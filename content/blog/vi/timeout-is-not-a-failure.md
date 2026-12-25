---
title: "Timeout không phải là thất bại: xử lý kết quả chưa rõ trong thanh toán"
date: "2026-12-10"
excerpt: "Khi một lời gọi thanh toán bị timeout, bạn không biết phía bên kia đã xảy ra chuyện gì. Coi đó là lỗi thông thường chính là lý do tiền của khách bị giữ lại."
tags: ["Payments", "Distributed Systems", "Spring Boot"]
---

Phần lớn code coi một lời gọi từ xa chỉ có hai kết quả: thành công hoặc thất bại. Trong thanh toán, mô hình đó sai, và chỗ hổng lộ ra ở nơi tệ nhất có thể: số dư của khách hàng.

## Ba kết quả

Một giao dịch thanh toán điển hình chạy qua nhiều bước:

1. **Giữ tiền** trên tài khoản khách hàng.
2. **Gọi** đối tác (nhà cung cấp hoá đơn, ngân hàng khác, mạng thẻ).
3. **Chốt** khoản giữ nếu đối tác chấp nhận, hoặc **hoàn lại** nếu đối tác từ chối.

Giờ giả sử bước 2 bị timeout. Chuyện gì đã xảy ra?

- Có thể request chưa từng tới được đối tác.
- Có thể đối tác đã xử lý xong, nhưng response bị mất trên đường về.
- Có thể đối tác vẫn đang xử lý.

Bạn không thể biết là trường hợp nào. Vì vậy một lời gọi từ xa thực ra có **ba** kết quả: *thành công*, *thất bại* và *chưa rõ*. Timeout thuộc nhóm thứ ba, không phải nhóm thứ hai.

## Vì sao "cứ coi là lỗi" lại sai

Nếu "chưa rõ" được xử lý như lỗi, luồng thường dừng lại: ghi log lỗi, đánh dấu giao dịch thất bại rồi trả về. Nhưng khoản giữ ở bước 1 vẫn còn đó. Không có gì chốt nó, cũng không có gì hoàn nó. Từ phía khách hàng, tiền đã rời khỏi số dư khả dụng mà giao dịch lại "thất bại". Ticket hỗ trợ gửi tới khi đó hoàn toàn có lý.

Sai lầm theo hướng ngược lại là coi "chưa rõ" là thành công rồi chốt luôn. Nếu đối tác chưa từng nhận được request, bạn đã thu tiền khách cho một việc không hề xảy ra.

Cả hai cách đoán đều không an toàn. "Chưa rõ" cần một nhánh xử lý riêng.

## Cho "chưa rõ" một nhánh riêng

Cách hiệu quả là thể hiện kết quả rõ ràng ngay trong hệ thống kiểu, để không luồng nào quên được trường hợp thứ ba:

```java
sealed interface CallOutcome {
    record Accepted(String partnerRef) implements CallOutcome {}
    record Rejected(String reason)     implements CallOutcome {}
    record Unknown(Throwable cause)    implements CallOutcome {}
}
```

Với `switch` trên sealed type, compiler bắt mọi nơi gọi phải quyết định `Unknown` có ý nghĩa gì với luồng của mình:

```java
switch (outcome) {
    case Accepted a -> settle(hold, a.partnerRef());
    case Rejected r -> reverse(hold, r.reason());
    case Unknown u  -> reverseAndNotify(hold, u.cause());
}
```

Với khoản giữ kiểu authorization, mặc định an toàn cho `Unknown` thường là **hoàn khoản giữ và báo cho phía bên kia**, để hai hệ thống kết thúc ở cùng một trạng thái. Nếu đối tác thực ra đã xử lý request, thông báo đó cho phép họ huỷ hoặc đối soát. Nguyên tắc rất đơn giản: không bao giờ để tiền nằm ở một trạng thái không ai chịu trách nhiệm.

Một số luồng có thể làm tốt hơn bằng cách **hỏi** trước: truy vấn trạng thái giao dịch từ đối tác, rồi chốt hoặc hoàn theo câu trả lời. Cách này dùng được khi đối tác có API tra trạng thái đáng tin cậy. Dù vậy, bạn vẫn cần một phương án dự phòng khi chính lời gọi tra trạng thái cũng timeout.

## Không phải timeout nào cũng là "chưa rõ"

Timeout không giống nhau, và phân biệt chúng rất đáng công:

- **Connect timeout**: kết nối chưa từng được thiết lập, nên request chưa hề được gửi. Đây là thất bại thật, và xử lý như thất bại là an toàn.
- **Read / response timeout**: request đã được gửi nhưng không nhận được phản hồi. Đây mới là "chưa rõ" thật sự.

Đặt quy tắc này ở **một chỗ dùng chung**, tức là một hàm phân loại duy nhất biến exception thành `CallOutcome`, tốt hơn nhiều so với lặp lại `catch (TimeoutException e)` ở từng luồng. Khi một quy tắc nằm ở hai mươi chỗ, nó sẽ bị cài đặt theo hai mươi cách hơi khác nhau.

```java
CallOutcome classify(Throwable error) {
    if (error instanceof ConnectException)         return new Rejected("never sent");
    if (error instanceof PartnerRejection rejected) return new Rejected(rejected.reason());
    return new Unknown(error); // timeouts, resets, anything not proven to have failed
}
```

Để ý giá trị mặc định: một lỗi chỉ được coi là thất bại khi bạn chứng minh được request không gây ra tác động gì. Kết nối bị reset giữa lúc đang nhận response cũng "chưa rõ" y như timeout. Khi nghi ngờ, hãy trả về `Unknown`.

## Lệnh hoàn phải gửi lại được nhiều lần

Khi "chưa rõ" dẫn đến lệnh hoàn, chính lệnh hoàn lại trở thành một lời gọi từ xa có thể timeout. Vì vậy nó phải **idempotent**: gắn với giao dịch gốc, để gửi hai lần cũng có tác dụng như gửi một lần. Khi đó, câu trả lời cho "lệnh hoàn đã thành công chưa?" luôn là "gửi lại lần nữa", tốt hơn nhiều so với "kiểm tra thủ công".

Request gốc cũng vậy: gửi kèm một idempotency key cố định, để một lần retry phía đối tác không tạo ra lần thu tiền thứ hai.

## Đo lường nó

Cuối cùng, trạng thái "chưa rõ" cần được nhìn thấy. Một metric phân loại mỗi giao dịch thành **đã chốt, thất bại, timeout, hoặc đang xử lý** biến câu "thỉnh thoảng có tiền bị kẹt" thành một con số trên dashboard. Tỷ lệ timeout của một đối tác tăng lên thường là dấu hiệu đầu tiên cho thấy phía upstream có vấn đề, từ rất lâu trước khi khách hàng nhận ra.

## Tóm lại

- Một lời gọi từ xa có ba kết quả. Hãy mô hình hoá cả ba.
- Coi timeout là lỗi thì tiền bị giữ lại. Coi nó là thành công thì thu tiền cho việc không xảy ra.
- Với khoản giữ, mặc định an toàn cho "chưa rõ" là: hoàn lại và báo cho phía bên kia.
- Phân loại lỗi ở một chỗ. Connect timeout khác với read timeout.
- Làm cho lệnh hoàn và retry idempotent để "thử lại" luôn an toàn.

---
title: "Chuyển hệ thống feature flag mà không phải đổi một lần"
date: "2026-12-20"
excerpt: "Chuyển một loạt service thanh toán từ flag lưu trong Redis sang Unleash, từng service một, và bước nào cũng có đường lui."
tags: ["Feature Flags", "Unleash", "Redis", "Shared Libraries"]
---

Feature flag là công cụ bạn dùng để thay đổi một cách an toàn. Điều đó khiến việc thay chính hệ thống feature flag trở thành một bài toán khó xử: tấm lưới an toàn lại chính là thứ bạn đang thay.

Đây là cách chúng tôi chuyển một nhóm service thanh toán từ flag lưu trong Redis sang [Unleash](https://www.getunleash.io/), mà không cần một ngày chuyển đổi đồng loạt.

## Điểm xuất phát

Flag được lưu dưới dạng key trong Redis, đọc qua một thư viện dùng chung nhỏ mà service thanh toán nào cũng phụ thuộc. Cách này chạy được, nhưng có những giới hạn quen thuộc của một giải pháp tự làm:

- không có giao diện: đổi flag nghĩa là ghi thẳng vào Redis,
- không có targeting: một flag chỉ bật hoặc tắt cho tất cả mọi người,
- không có lịch sử ai đã đổi gì, vào lúc nào.

Unleash giải quyết cả ba. Phần khó không nằm ở Unleash, mà ở hàng chục chỗ gọi trên nhiều service vẫn phải chạy đúng trong suốt quá trình chuyển.

## Sao không đổi một lần cho xong?

Kế hoạch hấp dẫn nhất là đổi một lần: sửa thư viện để đọc từ Unleash, tạo lại mọi flag ở đó, rồi release tất cả service cùng lúc. Kế hoạch này thất bại vì những lý do dễ đoán:

- Mỗi service có lịch release riêng. Release đồng loạt giữa nhiều team tự nó đã là một dự án.
- Chỉ cần một flag bị thiếu hoặc cấu hình sai trên Unleash, một tính năng sẽ âm thầm đổi trạng thái trên production.
- Rollback nghĩa là rollback toàn bộ service.

Chúng tôi muốn điều ngược lại: service nào sẵn sàng thì chuyển, và quay lại được chỉ bằng một thay đổi cấu hình.

## Bước 1: một interface, hai nguồn

Thay đổi cốt lõi nằm ở thư viện dùng chung. Các chỗ gọi vốn đã đi qua một điểm vào duy nhất, nên chúng tôi đặt một interface phía sau nó:

```java
public interface FlagSource {
    Optional<Boolean> isEnabled(String flag, FlagContext context);
}
```

Rồi hai cài đặt, `RedisFlagSource` và `UnleashFlagSource`, chọn nguồn bằng cấu hình:

```yaml
feature-flags:
  provider: redis      # hoặc: unleash
```

Code nghiệp vụ không đổi gì cả. Nó vẫn hỏi `flags.isEnabled("new-fee-flow", ctx)`. Hệ thống nào trả lời là quyết định lúc triển khai, không phải quyết định trong code.

## Bước 2: luôn có giá trị mặc định an toàn

Để ý rằng `isEnabled` trả về `Optional`. Việc đọc flag có thể thất bại: Unleash không kết nối được, Redis timeout, flag chưa từng được tạo. Thư viện không bao giờ được biến những trường hợp đó thành exception trong một luồng thanh toán.

Vì vậy mỗi flag được khai báo kèm một **giá trị mặc định**, và giá trị đó phải là trạng thái *an toàn*:

```java
public static final Flag NEW_FEE_FLOW = Flag.of("new-fee-flow", false);
```

"An toàn" không phải lúc nào cũng là "tắt". Với tính năng mới, tắt là an toàn. Với một kill switch dùng để ngắt một tích hợp đang lỗi, mặc định an toàn tuỳ vào việc sự cố nào tệ hơn. Chọn mặc định cho từng flag là quyết định nghiệp vụ, nên nó cần nằm ngay cạnh định nghĩa flag để người review nhìn thấy, chứ không bị chôn trong một khối `catch`.

## Bước 3: targeting qua context

Chuyển sang Unleash cũng là dịp để thêm thứ Redis không làm được: chỉ bật flag cho một nhóm người dùng. Thư viện truyền một `FlagContext` với các thuộc tính như **loại khách hàng** và **tenant**, và các strategy của Unleash quyết định dựa trên đó. Nhờ vậy một luồng mới có thể chạy trước cho một nhóm khách hàng, mà không cần sửa code.

Nguồn Redis đơn giản là bỏ qua context. Nó trả lời giống nhau cho mọi người, như trước giờ vẫn vậy. Sự bất đối xứng này chấp nhận được trong lúc chuyển đổi, miễn là mọi người biết rằng targeting chỉ có tác dụng khi service đã chuyển sang Unleash.

## Bước 4: chuyển từng service một

Khi thư viện đã release, việc triển khai trở nên đều đặn:

1. Nâng service lên phiên bản thư viện mới, vẫn để `provider: redis`. Hành vi không đổi gì.
2. Tạo các flag của service đó trên Unleash, với giá trị giống hệt trong Redis.
3. Chuyển service đó sang `provider: unleash` ở một môi trường, rồi tới môi trường tiếp theo.
4. Nếu có gì bất thường, chuyển lại `redis`. Đó là một thay đổi cấu hình, không phải rollback code.

Mỗi service chuyển theo lịch riêng, và sự cố ở một service không bao giờ chặn các service khác.

Một bổ sung hữu ích trong kiểu chuyển đổi này là **so sánh song song**: đọc từ cả hai nguồn, dùng kết quả của nguồn cũ, và ghi log mỗi khi hai nguồn khác nhau. Một ngày log sạch là bằng chứng tốt rằng giá trị flag trên hệ thống mới đã khớp.

## Bước 5: xoá đường cũ

Khi service cuối cùng đã chạy trên Unleash, hãy xoá `RedisFlagSource`. Giữ một nhánh dự phòng đã chết "cho chắc" nghĩa là giữ code mà không ai test. Đường lui có ích trong lúc chuyển đổi; sau đó nó chỉ còn là gánh nặng.

## Tóm lại

- Đặt một interface giữa các chỗ gọi và nhà cung cấp flag; khi đó nhà cung cấp chỉ còn là chi tiết cấu hình.
- Đọc flag không bao giờ được ném exception. Khai báo mặc định an toàn cho từng flag, và coi việc chọn nó là quyết định nghiệp vụ.
- Chuyển từng service một, rollback chỉ bằng thay đổi cấu hình.
- Xoá nguồn cũ khi đã xong.

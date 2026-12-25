// ============================================================
// EDIT THIS FILE to customize your portfolio content.
// Every text field is bilingual: { en: "...", vi: "..." }.
// ============================================================

import type { L } from "@/lib/i18n";

export const site = {
  name: "Vo Tan Nguyen",
  role: {
    en: "Java Software Engineer",
    vi: "Kỹ sư phần mềm Java",
  } satisfies L,
  tagline: {
    en: "Backend engineer with nearly 5 years of experience building banking and enterprise systems, currently working on payments for a digital bank: transfers, bill collection, and fees.",
    vi: "Kỹ sư backend với gần 5 năm kinh nghiệm xây dựng hệ thống ngân hàng và doanh nghiệp, hiện làm mảng thanh toán cho một ngân hàng số: chuyển tiền, thu hoá đơn và thu phí.",
  } satisfies L,
  location: {
    en: "Ho Chi Minh City, Vietnam",
    vi: "TP. Hồ Chí Minh, Việt Nam",
  } satisfies L,
  email: "votannguyen1599@gmail.com",
  metaTitle: "Vo Tan Nguyen — Java Software Engineer",
  metaDescription:
    "Portfolio of Vo Tan Nguyen, a Java backend engineer building payment and banking systems.",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/gpaul1999",
    linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
    x: "",
  },
};

export const about: { paragraphs: L[] } = {
  paragraphs: [
    {
      en: "I'm a backend engineer working on payment systems with Java, Spring Boot, Kafka and Redis. I currently build payment features for Vikki Bank, from fund transfers to automatic bill collection and fee management.",
      vi: "Tôi là kỹ sư backend làm về hệ thống thanh toán với Java, Spring Boot, Kafka và Redis. Hiện tôi xây dựng các tính năng thanh toán cho Vikki Bank, từ chuyển tiền đến thu hoá đơn tự động và quản lý phí.",
    },
    {
      en: "I care about what happens when things go wrong: timeouts, reversals, duplicate requests, and jobs that fail halfway.",
      vi: "Tôi quan tâm đến những gì xảy ra khi hệ thống gặp sự cố: timeout, hoàn tiền, request trùng lặp và job bị dừng giữa chừng.",
    },
    {
      en: "I'm passionate about building maintainable, resilient backend systems, and I enjoy working in Agile environments where I can keep learning and improving.",
      vi: "Tôi đam mê xây dựng các hệ thống backend dễ bảo trì, có khả năng chịu lỗi, và thích làm việc trong môi trường Agile nơi tôi có thể liên tục học hỏi.",
    },
  ],
};

export type SkillGroup = {
  title: L;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: { en: "Languages", vi: "Ngôn ngữ lập trình" },
    skills: ["Java (8 to 25)", "JavaScript", "SQL", "HTML", "CSS", "XML"],
  },
  {
    title: { en: "Frameworks & Libraries", vi: "Framework & Thư viện" },
    skills: [
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Spring WebFlux",
      "R2DBC",
      "Quartz",
      "Resilience4j",
      "Quarkus",
      "Apache Camel",
      "Kafka",
      "Redis",
      "Hibernate / JPA",
      "Jmix",
      "JasperReports",
      "Maven",
    ],
  },
  {
    title: { en: "Databases", vi: "Cơ sở dữ liệu" },
    skills: [
      "SQL Server",
      "PostgreSQL",
      "Oracle",
      "Liquibase",
      "Schema design",
      "Indexing",
      "Query optimization",
      "Stored procedures",
    ],
  },
  {
    title: { en: "Tools & Practices", vi: "Công cụ & Quy trình" },
    skills: [
      "Docker",
      "Kubernetes",
      "AWS (Aurora, KMS, API Gateway)",
      "GitHub Actions",
      "Git",
      "Jira",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "Unleash",
      "Testcontainers",
      "Postman",
      "SonarQube",
      "Agile",
      "CI/CD",
      "RESTful APIs",
    ],
  },
  {
    title: { en: "Domain", vi: "Nghiệp vụ" },
    skills: [
      "Payment lifecycle",
      "Core banking GL posting",
      "Idempotency",
      "ISO 8583",
    ],
  },
];

export type Challenge = {
  title: L;
  body: L[];
};

export type CaseStudy = {
  context: L;
  problem?: L;
  solution?: L[];
  challenges?: Challenge[];
  results: L[];
  role: L;
  team: L;
};

export type Project = {
  slug: string;
  title: L;
  subtitle: L;
  period?: L;
  description: L;
  tech: string[];
  link?: string;
  repo?: string;
  featured?: boolean;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "vikki-bank-core-banking",
    title: {
      en: "Vikki Bank — Digital Banking Payment Platform",
      vi: "Vikki Bank — Nền tảng thanh toán ngân hàng số",
    },
    subtitle: {
      en: "Backend Developer · 20-person payment team, 150+ program",
      vi: "Backend Developer · Team thanh toán 20 người, chương trình 150+ người",
    },
    description: {
      en: "Payment platform of a digital bank: internal and interbank transfers, QR, bill payment, fees, and the portal used by bank staff.",
      vi: "Hệ thống thanh toán của một ngân hàng số: chuyển tiền nội bộ và liên ngân hàng, QR, thanh toán hoá đơn, thu phí và portal dành cho nhân viên ngân hàng.",
    },
    tech: ["Java 25", "Spring Boot", "WebFlux", "Kafka", "Redis", "PostgreSQL"],
    featured: true,
    caseStudy: {
      role: { en: "Backend Developer", vi: "Backend Developer" },
      team: {
        en: "20-person payment team · 150+ program",
        vi: "Team thanh toán 20 người · chương trình 150+ người",
      },
      context: {
        en: "Vikki is a digital bank in Vietnam. Its payment platform handles transfers, QR, bill payment and fees across many Spring Boot services, developed by a program of 150+ people. I work in the 20-person payment team, on both the backend services and the internal portal.",
        vi: "Vikki là ngân hàng số tại Việt Nam. Hệ thống thanh toán xử lý chuyển tiền, QR, thanh toán hoá đơn và thu phí trên nhiều service Spring Boot, do chương trình hơn 150 người phát triển. Tôi thuộc team thanh toán 20 người, làm cả backend và portal nội bộ.",
      },
      challenges: [
        {
          title: {
            en: "When a payment step times out",
            vi: "Khi một bước thanh toán bị timeout",
          },
          body: [
            {
              en: "A payment has several steps: hold the money, call the partner, then settle or reverse. A timeout is not a failure: the other side may have completed the request. Treating it as an ordinary failure can leave a customer's money on hold.",
              vi: "Một giao dịch có nhiều bước: giữ tiền, gọi đối tác, rồi chốt hoặc hoàn lại. Timeout không có nghĩa là thất bại, vì bên kia có thể đã xử lý xong. Nếu coi timeout như lỗi thường, tiền của khách có thể bị giữ lại.",
            },
            {
              en: "My approach was to handle \"unknown\" as its own outcome. When the result of a hold is unclear, the flow sends a reversal and informs the billing service, so both sides end in the same state. The timeout check lives in one shared place instead of being repeated in each flow.",
              vi: "Tôi xử lý \"chưa rõ kết quả\" như một trường hợp riêng. Khi không biết bước giữ tiền có thành công hay không, hệ thống gửi lệnh hoàn và báo cho service hoá đơn, để hai bên có cùng trạng thái. Phần kiểm tra timeout nằm ở một chỗ dùng chung, không lặp lại ở từng luồng.",
            },
          ],
        },
        {
          title: {
            en: "Collecting fees automatically without charging twice",
            vi: "Thu phí tự động mà không thu hai lần",
          },
          body: [
            {
              en: "Fees can be collected by a scheduled job or paid manually by the customer, and both can happen at the same time. I used a Redis lock per customer so only one of them runs. If the fee service is unavailable, the bill is recalculated in a later step instead of being lost. Scheduled jobs skip a single bad bill, but stop early when failures keep repeating.",
              vi: "Phí có thể do job thu theo lịch hoặc do khách tự trả, và hai việc này có thể xảy ra cùng lúc. Tôi dùng Redis lock theo từng khách hàng để chỉ một bên được chạy. Nếu service tính phí không phản hồi, hoá đơn được tính lại ở bước sau chứ không bị mất. Job bỏ qua một hoá đơn lỗi, nhưng dừng sớm khi lỗi lặp lại liên tục.",
            },
          ],
        },
        {
          title: {
            en: "Changing feature-flag provider without a big switch",
            vi: "Đổi hệ thống feature flag mà không phải chuyển một lần",
          },
          body: [
            {
              en: "Flags were read from Redis, and the team wanted to move to Unleash. I extended the shared library so a service can read from either source, with safe defaults when a flag cannot be read. Services could then move gradually and return to Redis if needed.",
              vi: "Flag trước đây đọc từ Redis, team muốn chuyển sang Unleash. Tôi mở rộng thư viện dùng chung để mỗi service đọc được từ cả hai nguồn, và có giá trị mặc định an toàn khi không đọc được flag. Nhờ vậy từng service chuyển dần, và quay lại Redis được khi cần.",
            },
          ],
        },
      ],
      results: [
        {
          en: "Unclear payment results are reversed instead of being left on hold",
          vi: "Giao dịch chưa rõ kết quả được hoàn lại, không để tiền bị giữ",
        },
        {
          en: "Automatic and manual fee collection no longer run at the same time for one customer",
          vi: "Thu tự động và trả thủ công không còn chạy cùng lúc cho một khách hàng",
        },
        {
          en: "One shared feature-flag library used across the payment services",
          vi: "Các service thanh toán dùng chung một thư viện feature flag",
        },
        {
          en: "Line coverage of the main payment service raised from about 70% to 80%",
          vi: "Coverage theo dòng của service thanh toán chính tăng từ khoảng 70% lên 80%",
        },
      ],
    },
  },
  {
    slug: "core-banking-microservice-platform",
    title: {
      en: "Domestic Credit Card Payment System",
      vi: "Hệ thống thanh toán thẻ tín dụng nội địa",
    },
    subtitle: {
      en: "Lead Developer · Team of 3",
      vi: "Lead Developer · Nhóm 3 người",
    },
    period: { en: "Mar 2025 — Nov 2025", vi: "03/2025 — 11/2025" },
    description: {
      en: "Payment system for a domestic credit card issuing program — a modular microservice platform with dynamic Camel routing, centralized error handling, and a secure transaction pipeline.",
      vi: "Hệ thống thanh toán cho chương trình phát hành thẻ tín dụng nội địa — nền tảng microservice mô-đun với Camel routing động, xử lý lỗi tập trung và pipeline giao dịch bảo mật.",
    },
    tech: [
      "Quarkus",
      "Apache Camel",
      "Redis",
      "Oracle",
      "JPA / Hibernate",
      "JasperReports",
    ],
    featured: true,
    caseStudy: {
      role: { en: "Lead Developer", vi: "Lead Developer" },
      team: { en: "3 engineers", vi: "3 kỹ sư" },
      context: {
        en: "BC Card Viet Nam was building a payment system for a domestic credit card that would be issued in the near future. The platform had to connect many internal banking services, with strict requirements on integrity, auditability, and response time.",
        vi: "BC Card Việt Nam khi đó đang xây dựng hệ thống thanh toán cho một thẻ tín dụng nội địa sắp phát hành. Nền tảng phải kết nối nhiều dịch vụ ngân hàng nội bộ, với yêu cầu khắt khe về tính toàn vẹn, khả năng kiểm toán và thời gian phản hồi.",
      },
      problem: {
        en: "Integrating many banking services traditionally means writing repetitive integration code for every new flow: duplicated business logic, scattered error handling, and slow turnaround whenever a route changes. Under load, naive database access and synchronous service calls also become bottlenecks.",
        vi: "Tích hợp nhiều dịch vụ ngân hàng theo cách truyền thống đồng nghĩa với việc viết code tích hợp lặp đi lặp lại cho mỗi luồng mới: logic nghiệp vụ trùng lặp, xử lý lỗi rải rác, và mỗi lần thay đổi route đều mất nhiều thời gian. Khi tải tăng, truy cập database trực tiếp và gọi dịch vụ đồng bộ cũng trở thành nút thắt cổ chai.",
      },
      solution: [
        {
          en: "Designed dynamic Apache Camel integration flows configured via YAML + Java DSL, so new integration routes can be added or changed through configuration instead of code.",
          vi: "Thiết kế luồng tích hợp Apache Camel động, cấu hình qua YAML + Java DSL, cho phép thêm hoặc thay đổi route tích hợp bằng cấu hình thay vì viết code.",
        },
        {
          en: "Implemented a standardized processor architecture with centralized exception handling, eliminating duplicated business logic across services.",
          vi: "Xây dựng kiến trúc processor chuẩn hóa với xử lý ngoại lệ tập trung, loại bỏ logic nghiệp vụ trùng lặp giữa các dịch vụ.",
        },
        {
          en: "Added a Redis caching layer and used Redis Pub/Sub and Streams for asynchronous communication across distributed services.",
          vi: "Bổ sung lớp cache Redis và dùng Redis Pub/Sub, Streams cho giao tiếp bất đồng bộ giữa các dịch vụ phân tán.",
        },
        {
          en: "Designed a secure transaction pipeline using an Encrypt-then-MAC mechanism to guarantee integrity and authenticity of sensitive payment data.",
          vi: "Thiết kế pipeline giao dịch bảo mật theo cơ chế Encrypt-then-MAC để đảm bảo tính toàn vẹn và xác thực của dữ liệu thanh toán nhạy cảm.",
        },
        {
          en: "Built automated reporting workflows with file monitoring and real-time PDF generation using JasperReports, plus scheduled jobs for operational processes.",
          vi: "Xây dựng luồng báo cáo tự động với giám sát file và sinh PDF thời gian thực bằng JasperReports, cùng các scheduled job cho quy trình vận hành.",
        },
      ],
      results: [
        {
          en: "~60% less manual effort when adding or changing integration routes",
          vi: "Giảm ~60% công sức thủ công khi thêm hoặc thay đổi route tích hợp",
        },
        {
          en: "~70% reduction in duplicated logic and error-handling code",
          vi: "Giảm ~70% code trùng lặp và code xử lý lỗi",
        },
        {
          en: "30%+ faster API response times under high-load scenarios",
          vi: "Cải thiện hơn 30% thời gian phản hồi API ở kịch bản tải cao",
        },
        {
          en: "A transaction processing module designed for high-concurrency internal banking operations",
          vi: "Mô-đun xử lý giao dịch được thiết kế cho nghiệp vụ ngân hàng nội bộ với độ đồng thời cao",
        },
      ],
    },
  },
  {
    slug: "ggi-tokio-marine-insurance-platform",
    title: {
      en: "GGI Tokio Marine Insurance Platform",
      vi: "Nền tảng Bảo hiểm GGI Tokio Marine",
    },
    subtitle: {
      en: "Lead Developer · Team of 3",
      vi: "Lead Developer · Nhóm 3 người",
    },
    description: {
      en: "A joint-venture insurance platform combining domestic and global expertise, focused on maintaining core application components, production stability, and feature delivery.",
      vi: "Nền tảng bảo hiểm liên doanh kết hợp chuyên môn nội địa và quốc tế, tập trung vào bảo trì các thành phần lõi, ổn định production và triển khai tính năng.",
    },
    tech: [
      "Spring MVC",
      "Hibernate / JPA",
      "Batch Jobs",
      "Quartz",
      "SQL Server",
      "JasperReports",
    ],
    caseStudy: {
      role: { en: "Lead Developer", vi: "Lead Developer" },
      team: { en: "3 engineers", vi: "3 kỹ sư" },
      context: {
        en: "GGI Tokio Marine is a joint-venture insurance platform that combines domestic and global insurance expertise. The project required steady production support while continuing to evolve core application features.",
        vi: "GGI Tokio Marine là nền tảng bảo hiểm liên doanh kết hợp chuyên môn bảo hiểm trong nước và quốc tế. Dự án cần vừa hỗ trợ production ổn định, vừa tiếp tục phát triển các tính năng lõi.",
      },
      problem: {
        en: "The platform needed reliable maintenance for critical insurance workflows, fast resolution of production issues, and safe feature updates without interrupting daily business operations.",
        vi: "Nền tảng cần được bảo trì ổn định cho các luồng nghiệp vụ bảo hiểm quan trọng, xử lý nhanh sự cố production và triển khai thay đổi an toàn mà không gián đoạn vận hành hằng ngày.",
      },
      solution: [
        {
          en: "Led development and maintenance of core application components using Spring MVC, Hibernate, JPA, SQL Server, Quartz, and JasperReports.",
          vi: "Dẫn dắt phát triển và bảo trì các thành phần lõi bằng Spring MVC, Hibernate, JPA, SQL Server, Quartz và JasperReports.",
        },
        {
          en: "Resolved production issues, debugged defects, and supported release updates for key insurance workflows.",
          vi: "Xử lý sự cố production, debug lỗi và hỗ trợ release cho các luồng nghiệp vụ bảo hiểm chính.",
        },
        {
          en: "Coordinated implementation work within a small team to keep maintenance and feature delivery moving in parallel.",
          vi: "Điều phối công việc trong nhóm nhỏ để vừa duy trì hệ thống vừa triển khai tính năng mới song song.",
        },
      ],
      results: [
        {
          en: "Maintained seamless production operation for a live insurance platform",
          vi: "Duy trì vận hành production ổn định cho nền tảng bảo hiểm đang hoạt động",
        },
        {
          en: "Delivered feature updates while resolving defects in critical workflows",
          vi: "Triển khai cập nhật tính năng song song với xử lý lỗi trong các luồng nghiệp vụ quan trọng",
        },
        {
          en: "Supported production stability through hands-on debugging and issue resolution",
          vi: "Hỗ trợ ổn định production thông qua debug và xử lý sự cố trực tiếp",
        },
      ],
    },
  },
  {
    slug: "msig-indonesia-insurance-platform",
    title: {
      en: "MSIG Indonesia Insurance Platform",
      vi: "Nền tảng Bảo hiểm MSIG Indonesia",
    },
    subtitle: {
      en: "Developer · Team of 11",
      vi: "Developer · Nhóm 11 người",
    },
    description: {
      en: "A comprehensive insurance platform for MSIG Indonesia, improving policy management and customer experience through new features, change requests, workflows, and scheduled processing.",
      vi: "Nền tảng bảo hiểm toàn diện cho MSIG Indonesia, cải thiện quản lý hợp đồng và trải nghiệm khách hàng thông qua tính năng mới, change request, workflow và xử lý định kỳ.",
    },
    tech: [
      "Spring Boot",
      "Hibernate / JPA",
      "RESTful API",
      "VPMS Model",
      "Batch Jobs",
      "Quartz",
      "SQL Server",
      "JasperReports",
    ],
    caseStudy: {
      role: { en: "Developer", vi: "Developer" },
      team: { en: "11 engineers", vi: "11 kỹ sư" },
      context: {
        en: "MSIG Indonesia needed a comprehensive insurance platform to support policy management and improve customer experience across business workflows.",
        vi: "MSIG Indonesia cần một nền tảng bảo hiểm toàn diện để hỗ trợ quản lý hợp đồng và cải thiện trải nghiệm khách hàng trên nhiều luồng nghiệp vụ.",
      },
      problem: {
        en: "The project had to continuously absorb client change requests while preserving reliability across microservices, workflows, scheduled jobs, and SQL Server-backed operations.",
        vi: "Dự án cần liên tục tiếp nhận change request từ khách hàng nhưng vẫn giữ độ tin cậy cho microservices, workflow, batch job và các nghiệp vụ sử dụng SQL Server.",
      },
      solution: [
        {
          en: "Implemented new features and change requests with Spring Boot, Hibernate, JPA, RESTful APIs, and the VPMS model.",
          vi: "Triển khai tính năng mới và change request bằng Spring Boot, Hibernate, JPA, RESTful API và VPMS model.",
        },
        {
          en: "Debugged and resolved software defects to maintain platform reliability across policy-management workflows.",
          vi: "Debug và xử lý lỗi phần mềm để duy trì độ tin cậy cho các workflow quản lý hợp đồng.",
        },
        {
          en: "Worked with microservices, workflows, Quartz batch jobs, SQL Server, and JasperReports for operational processing and reporting.",
          vi: "Làm việc với microservices, workflow, Quartz batch job, SQL Server và JasperReports cho xử lý vận hành và báo cáo.",
        },
      ],
      results: [
        {
          en: "Delivered client-requested enhancements for policy-management workflows",
          vi: "Triển khai các cải tiến theo yêu cầu khách hàng cho luồng quản lý hợp đồng",
        },
        {
          en: "Maintained reliability by debugging and resolving defects during active development",
          vi: "Duy trì độ tin cậy bằng việc debug và xử lý lỗi trong quá trình phát triển",
        },
        {
          en: "Supported scheduled processing and reporting through batch jobs and JasperReports",
          vi: "Hỗ trợ xử lý định kỳ và báo cáo thông qua batch job và JasperReports",
        },
      ],
    },
  },
  {
    slug: "pga-philippines-insurance-platform",
    title: {
      en: "PGA Philippines Insurance Platform",
      vi: "Nền tảng Bảo hiểm PGA Philippines",
    },
    subtitle: {
      en: "Developer · Team of 25",
      vi: "Developer · Nhóm 25 người",
    },
    description: {
      en: "An insurance platform for Prudential Guarantee and Assurance, Inc., a leading non-life insurance company in the Philippines, focused on feature delivery, workflow reliability, and scheduled processing.",
      vi: "Nền tảng bảo hiểm cho Prudential Guarantee and Assurance, Inc., công ty bảo hiểm phi nhân thọ hàng đầu tại Philippines, tập trung vào triển khai tính năng, độ tin cậy workflow và xử lý định kỳ.",
    },
    tech: [
      "Spring Boot",
      "Hibernate / JPA",
      "RESTful API",
      "Batch Jobs",
      "Quartz",
      "SQL Server",
      "JasperReports",
    ],
    caseStudy: {
      role: { en: "Developer", vi: "Developer" },
      team: { en: "25 engineers", vi: "25 kỹ sư" },
      context: {
        en: "PGA Philippines is tied to Prudential Guarantee and Assurance, Inc., a leading non-life insurance company in the Philippines. The platform supported ongoing insurance operations and client-driven enhancements.",
        vi: "PGA Philippines gắn với Prudential Guarantee and Assurance, Inc., công ty bảo hiểm phi nhân thọ hàng đầu tại Philippines. Nền tảng hỗ trợ vận hành bảo hiểm và các cải tiến theo yêu cầu khách hàng.",
      },
      problem: {
        en: "The platform required steady delivery of new features and change requests while keeping microservices, workflows, and scheduled batch jobs stable for business users.",
        vi: "Nền tảng cần triển khai đều đặn tính năng mới và change request trong khi vẫn giữ ổn định microservices, workflow và batch job cho người dùng nghiệp vụ.",
      },
      solution: [
        {
          en: "Implemented new features and change requests using Spring Boot, Hibernate, JPA, RESTful APIs, SQL Server, and JasperReports.",
          vi: "Triển khai tính năng mới và change request bằng Spring Boot, Hibernate, JPA, RESTful API, SQL Server và JasperReports.",
        },
        {
          en: "Debugged and resolved software defects to keep insurance workflows reliable during active delivery.",
          vi: "Debug và xử lý lỗi phần mềm để giữ độ tin cậy cho các workflow bảo hiểm trong quá trình phát triển.",
        },
        {
          en: "Worked with microservices, workflow logic, Quartz batch scheduling, and reporting flows for daily operations.",
          vi: "Làm việc với microservices, logic workflow, Quartz batch scheduling và luồng báo cáo cho vận hành hằng ngày.",
        },
      ],
      results: [
        {
          en: "Delivered feature updates and change requests for a large insurance delivery team",
          vi: "Triển khai cập nhật tính năng và change request trong một đội dự án bảo hiểm quy mô lớn",
        },
        {
          en: "Helped maintain workflow reliability through defect resolution and production-oriented debugging",
          vi: "Góp phần duy trì độ tin cậy workflow thông qua xử lý lỗi và debug theo hướng production",
        },
        {
          en: "Supported scheduled insurance processing with Quartz batch jobs and reporting workflows",
          vi: "Hỗ trợ xử lý bảo hiểm định kỳ bằng Quartz batch job và các luồng báo cáo",
        },
      ],
    },
  },
];

export type TimelineItem = {
  company: L;
  role: L;
  period: L;
  description: L;
  highlights?: L[];
  tech?: string[];
  type: "work" | "education";
};

export const timeline: TimelineItem[] = [
  {
    type: "work",
    company: {
      en: "CMC Global (Vikki Bank project)",
      vi: "CMC Global (dự án Vikki Bank)",
    },
    role: { en: "Java Software Engineer", vi: "Kỹ sư phần mềm Java" },
    period: { en: "Nov 2025 — Present", vi: "11/2025 — Hiện tại" },
    description: {
      en: "Developing payment features for a digital bank across multiple microservices and the internal banking portal.",
      vi: "Phát triển các tính năng thanh toán cho một ngân hàng số trên nhiều microservice và portal ngân hàng nội bộ.",
    },
    highlights: [
      {
        en: "Delivered SMS-fee collection and automatic apartment-fee payment, from scheduled bill inquiry to ledger posting and customer notification",
        vi: "Triển khai thu phí SMS và thanh toán phí chung cư tự động, từ truy vấn hoá đơn theo lịch đến hạch toán sổ cái và thông báo cho khách hàng",
      },
      {
        en: "Corrected timeout handling in partner bill payments so that money held by an unclear authorization is reversed",
        vi: "Sửa cách xử lý timeout trong thanh toán hoá đơn qua đối tác, để khoản tiền đang bị giữ khi chưa rõ kết quả cấp phép được hoàn lại",
      },
      {
        en: "Extended the shared feature-flag library and rolled it out across the payment services",
        vi: "Mở rộng thư viện feature flag dùng chung và triển khai cho các service thanh toán",
      },
      {
        en: "Raised line coverage of the main payment service from about 70% to 80% (generated code excluded)",
        vi: "Nâng coverage theo dòng của service thanh toán chính từ khoảng 70% lên 80% (không tính code sinh tự động)",
      },
    ],
    tech: ["Java 25", "Spring Boot", "WebFlux", "Kafka", "Redis", "PostgreSQL"],
  },
  {
    type: "work",
    company: { en: "BC Card Viet Nam", vi: "BC Card Việt Nam" },
    role: { en: "Java Software Engineer", vi: "Kỹ sư phần mềm Java" },
    period: { en: "Mar 2025 — Nov 2025", vi: "03/2025 — 11/2025" },
    description: {
      en: "Lead developer building a domestic credit card payment system with Quarkus and Apache Camel.",
      vi: "Lead developer xây dựng hệ thống thanh toán thẻ tín dụng nội địa với Quarkus và Apache Camel.",
    },
    highlights: [
      {
        en: "Built dynamic Camel integration flows using YAML + Java DSL, reducing manual integration effort by ~60%",
        vi: "Xây dựng luồng tích hợp Camel động bằng YAML + Java DSL, giảm ~60% công sức tích hợp thủ công",
      },
      {
        en: "Standardized processor architecture, eliminating duplicated business logic and reducing error-handling code by ~70%",
        vi: "Chuẩn hóa kiến trúc processor, loại bỏ logic nghiệp vụ trùng lặp và giảm ~70% code xử lý lỗi",
      },
      {
        en: "Implemented Redis caching layer, improving API response time by 30%+ under high-load scenarios",
        vi: "Triển khai lớp cache Redis, cải thiện hơn 30% thời gian phản hồi API ở kịch bản tải cao",
      },
      {
        en: "Leveraged Redis Pub/Sub and Streams for asynchronous communication across distributed services",
        vi: "Ứng dụng Redis Pub/Sub và Streams cho giao tiếp bất đồng bộ giữa các dịch vụ phân tán",
      },
      {
        en: "Applied Encrypt-then-MAC security mechanism to ensure integrity and authenticity of transactional messages",
        vi: "Áp dụng cơ chế bảo mật Encrypt-then-MAC đảm bảo tính toàn vẹn và xác thực của thông điệp giao dịch",
      },
    ],
    tech: ["Quarkus", "Apache Camel", "Redis", "Oracle", "JasperReports"],
  },
  {
    type: "work",
    company: {
      en: "DXC Technology Service Vietnam",
      vi: "DXC Technology Service Vietnam",
    },
    role: { en: "Analyst Software Engineering", vi: "Analyst Software Engineering" },
    period: { en: "Jan 2022 — Mar 2025", vi: "01/2022 — 03/2025" },
    description: {
      en: "Developed and maintained enterprise insurance platforms supporting large-scale daily policy and claims transactions.",
      vi: "Phát triển và bảo trì các nền tảng bảo hiểm doanh nghiệp phục vụ khối lượng lớn giao dịch hợp đồng và bồi thường mỗi ngày.",
    },
    highlights: [
      {
        en: "Improved backend performance by 20% through query tuning, indexing strategies, and transaction optimization",
        vi: "Cải thiện 20% hiệu năng backend nhờ tinh chỉnh truy vấn, chiến lược index và tối ưu giao dịch",
      },
      {
        en: "Reduced batch job execution time by 25%, improving operational efficiency",
        vi: "Giảm 25% thời gian chạy batch job, nâng cao hiệu quả vận hành",
      },
      {
        en: "Contributed to maintaining 99%+ system uptime in production environments",
        vi: "Góp phần duy trì uptime hệ thống trên 99% ở môi trường production",
      },
    ],
    tech: ["Spring Boot", "Hibernate", "SQL Server", "Batch Jobs", "Quartz"],
  },
  {
    type: "education",
    company: {
      en: "Industrial University of Ho Chi Minh City",
      vi: "Đại học Công nghiệp TP. Hồ Chí Minh",
    },
    role: { en: "Software Engineering", vi: "Kỹ thuật phần mềm" },
    period: { en: "2017 — 2022", vi: "2017 — 2022" },
    description: {
      en: "Studied software engineering — foundations in programming, databases, and system design.",
      vi: "Theo học ngành kỹ thuật phần mềm — nền tảng về lập trình, cơ sở dữ liệu và thiết kế hệ thống.",
    },
  },
];

export const certifications: L[] = [
  {
    en: "Agile Software Development: Scrum for Developers (2024)",
    vi: "Agile Software Development: Scrum for Developers (2024)",
  },
  { en: "TOEIC 635 (2024)", vi: "TOEIC 635 (2024)" },
];

export const awards: L[] = [
  {
    en: "Star Award — DXC Technology, Q4 2024",
    vi: "Star Award — DXC Technology, Q4 2024",
  },
  {
    en: "Best Team Award — DXC Technology, Q1 2024",
    vi: "Best Team Award — DXC Technology, Q1 2024",
  },
];

// Văn bản tiếng Việt. app.js điền các chỗ {name}; **đậm** sẽ hiển thị chữ đậm.
window.I18N = {
  speech: 'vi-VN',
  t: {
    title: 'Hướng dẫn dễ hiểu về Modu AI (모두의 AI)',
    skip: 'Bỏ qua, đến nội dung chính',
    brandAria: 'Hướng dẫn dễ hiểu về Modu AI — trang chủ',
    toolsAria: 'Cài đặt hiển thị',
    font: 'Cỡ chữ', fs1: 'Thường', fs2: 'Lớn', fs3: 'Rất lớn',
    say: 'Đọc to',
    langLabel: 'Ngôn ngữ',
    pillOn: 'Modu AI · Đã có thể dùng miễn phí',
    pillSoon: 'D-{d} · Ra mắt chính thức ngày 15/12/2026',
    h1: 'Bắt đầu dùng AI theo cách bạn vẫn quen',
    lead: '“Modu AI” (모두의 AI, “AI cho mọi người”) là dịch vụ AI miễn phí dành cho người dân Hàn Quốc. Cách nào tiện nhất với bạn? Chọn một cách, chúng tôi sẽ chỉ bạn cách bắt đầu.',
    go: 'Bắt đầu với {name} →',
    choiceAria: 'Bắt đầu {how}: {name}',
    emptyH: 'Chưa biết chọn cái nào?',
    emptySub: 'Hãy chạm vào lựa chọn giống bạn nhất.',
    guideH: '“{name}” — {how}',
    official: 'Xem giới thiệu chính thức',
    startH: 'Bắt đầu ngay',
    dev: 'Có vẻ bạn đang dùng **{dev}**, nên nút phù hợp được đặt ở trên cùng.',
    callTop: 'AI qua điện thoại {name} · Chạm để gọi',
    callNote: 'Gọi điện hay nhắn tin đều dùng số này.',
    askH: 'Cứ hỏi như khi bạn nói chuyện',
    askSub: 'Không cần từ ngữ khó. Chạm vào câu hỏi để sao chép bản tiếng Hàn, rồi dán vào dịch vụ bạn đã chọn.',
    catsAria: 'Chủ đề',
    askNote: 'Các câu hỏi chỉ là ví dụ.',
    copyHint: 'Chạm để chép bản tiếng Hàn',
    copied: 'Đã chép câu tiếng Hàn. Hãy dán vào {name}.',
    copyFail: 'Không chép được. Bạn hãy tự gõ câu hỏi nhé.',
    cmpH: 'Ba dịch vụ khác nhau thế nào',
    cmpStart: 'Cách bắt đầu', cmpCall: 'Cách sử dụng', cmpGood: 'Phù hợp khi', cmpBtn: 'Xem cách bắt đầu',
    safeH: 'Bốn nguyên tắc dùng AI an toàn',
    safeSub: 'AI là trợ thủ thông minh, nhưng người kiểm tra cuối cùng là bạn.',
    faqH: 'Câu hỏi thường gặp',
    foot1: '**Hướng dẫn dễ hiểu về Modu AI** (모두의 AI 쉬운길) là trang hướng dẫn không chính thức, không liên quan đến chính phủ hay các doanh nghiệp. Nội dung dựa trên trang web chính thức tại thời điểm ngày 14/12/2026.',
    footOfficial: 'Trang web chính thức',
    footTm: 'Tên dịch vụ và nhãn hiệu thuộc về các công ty tương ứng.',
    sayOn: 'Đã bật đọc to. Chạm vào đoạn chữ bạn muốn nghe.',
    sayFail: 'Trình duyệt này không hỗ trợ đọc to.'
  },
  devs: { ios: 'iPhone hoặc iPad', android: 'điện thoại Android', pc: 'máy tính' },
  tips: [
    '**Đừng bao giờ cho AI biết mật khẩu hay số thẻ.** Chỉ thanh toán trên màn hình thanh toán chính thức mà dịch vụ hiển thị.',
    '**Kiểm tra lại số tiền và ngày trước khi thanh toán hay đặt chỗ.** Chỉ bấm “xác nhận” khi mọi thứ đã đúng.',
    '**Kiểm tra lại thông tin quan trọng.** Với trợ cấp, sức khỏe hay thuế, hãy xác nhận lại qua trang web hoặc điện thoại của cơ quan liên quan.',
    '**Không rõ thì cứ hỏi.** Gia đình, trung tâm hành chính phường (주민센터) hay trung tâm học kỹ năng số (디지털배움터) đều có thể giúp. Khi đi du lịch, đường dây hỗ trợ du lịch Hàn Quốc **1330** có hỗ trợ tiếng Việt.'
  ],
  faq: [
    ['Có mất phí không?', 'Theo giới thiệu chính thức, Modu AI cho phép toàn dân dùng miễn phí các dịch vụ AI của Hàn Quốc. Tuy nhiên, hàng hóa hay dịch vụ bạn đặt hoặc mua qua AI thì vẫn phải trả tiền riêng.'],
    ['Người nước ngoài có dùng được không?', 'Giới thiệu chính thức nói đây là dịch vụ dành cho toàn dân (국민). Không có thông tin cho biết người nước ngoài cư trú hay du khách có dùng được mọi tính năng hay không, nên bạn hãy kiểm tra trên trang web chính thức. Các dịch vụ được làm cho Hàn Quốc và chủ yếu bằng tiếng Hàn.'],
    ['Tôi có phải viết bằng tiếng Hàn không?', 'Không nhất thiết. Hãy thử bằng tiếng Việt trước. Nếu câu trả lời bằng tiếng Hàn, hãy thêm “Xin hãy trả lời bằng tiếng Việt”. Các câu hỏi ví dụ trên trang này được sao chép bằng tiếng Hàn, đó là cách chắc chắn nhất.'],
    ['Khi nào tôi có thể bắt đầu?', 'Cả ba dịch vụ dự kiến ra mắt chính thức vào ngày 15/12/2026. Số điện thoại AI của A.ll là 1532-1000; các cách truy cập khác xem trên trang web chính thức.'],
    ['Đây có phải trang web chính thức không?', 'Không. Đây là trang hướng dẫn không chính thức giúp bạn bắt đầu. Để có thông tin chính xác và mới nhất, hãy xem trang web chính thức (ai4all.go.kr).']
  ],
  svc: {
    kakao: {
      how: 'qua KakaoTalk', by: 'Liên danh Kakao',
      who: 'Hỏi ngay trong cửa sổ chat KakaoTalk bạn vẫn dùng',
      one: 'Trò chuyện với AI ngay trong KakaoTalk, không cần cài thêm ứng dụng. Dịch vụ đang được chuẩn bị để bạn có thể tra cứu thông tin, đăng ký dịch vụ công và đặt chỗ ngay trong cuộc trò chuyện. Tên tiếng Hàn là **톡톡박사** (“Toktok Baksa”).',
      steps: [
        ['Mở KakaoTalk', 'KakaoTalk bạn đang dùng là đủ.'],
        ['Tìm và thêm kênh “톡톡박사”', 'Hãy dùng **tìm kiếm kênh**, không phải “thêm bạn” (danh bạ hoặc ID).',
          ['Chạm vào thẻ **Bạn bè** (**[친구]**) ở góc dưới cùng bên trái của KakaoTalk.', 'Chạm vào biểu tượng **kính lúp (tìm kiếm)** ở góc trên bên phải.',
           'Gõ **톡톡박사** bằng tiếng Hàn vào ô tìm kiếm.', 'Trong mục **Kênh** (**[채널]**) của kết quả, chọn 톡톡박사 rồi chạm **Thêm kênh** (**[채널 추가]**), cửa sổ chat sẽ mở ngay.'],
          'Trước ngày ra mắt chính thức 15/12, có thể kênh chưa hiện trong kết quả tìm kiếm.'],
        ['Hỏi tự nhiên như nói chuyện', 'Việc đăng ký hay đặt chỗ cũng được hướng dẫn từng bước trong cửa sổ chat.']
      ],
      links: { ios: ['Tải KakaoTalk', 'App Store'], android: ['Tải KakaoTalk', 'Google Play'], pc: ['Dùng trên web', 'Bản web cho PC/Mac'] },
      chips: [['Trò chuyện', 'trả lời tìm kiếm, trò chuyện bằng giọng nói'], ['Công', 'thông báo trợ cấp, tàu KTX, lương hưu quốc gia'], ['Đặc biệt', 'sức khỏe, đố vui cho người cao tuổi, thuế']],
      start: 'Tìm trong KakaoTalk (không cần cài đặt)', call: 'Nhắn tin hoặc nói', good: 'Tìm hiểu trợ cấp, lương hưu và đăng ký luôn'
    },
    phone: {
      how: 'qua điện thoại hoặc tin nhắn', by: 'Liên danh SKT',
      who: 'Không rành ứng dụng? Chỉ cần gọi đến 1532-1000',
      one: 'AI có số điện thoại riêng (1532-1000). Hãy gọi điện hoặc nhắn tin việc bạn cần; mục tiêu là AI sẽ làm giúp bạn những việc hằng ngày như đặt chỗ.',
      steps: [
        ['Gọi hoặc nhắn tin đến 1532-1000', 'Không cần ứng dụng, cứ hỏi qua điện thoại như bình thường.', null, null, 'Dịch vụ được làm cho Hàn Quốc nên dùng tiếng Hàn là chắc chắn nhất.'],
        ['Nói việc bạn cần', 'Ví dụ: “Gọi đến nhà hàng quen của tôi và đặt bàn giúp tôi.”'],
        ['AI xử lý và báo kết quả', 'Bạn sẽ được thông báo lại những gì đã làm.']
      ],
      links: { ios: ['Tải ứng dụng A.', 'App Store'], android: ['Tải ứng dụng A.', 'Google Play'], pc: ['Dùng trên web', 'Bản web cho PC/Mac'] },
      chips: [['Cách dùng', 'ứng dụng, web, điện thoại, tin nhắn'], ['Công', 'thông báo trợ cấp, tàu KTX, chứng nhận điện tử'], ['Đặc biệt', 'gọi điện thay bạn, hỗ trợ việc làm']],
      start: 'Gọi hoặc nhắn tin đến 1532-1000 (không cần ứng dụng)', call: 'Điện thoại, tin nhắn, ứng dụng, web', good: 'Nhờ gọi điện đặt chỗ ở nhà hàng hay phòng khám'
    },
    search: {
      how: 'khi tìm kiếm trên mạng', by: 'Liên danh KT',
      who: 'Gọi AI ngay tại nơi bạn đang tìm kiếm',
      one: 'Dùng AI hội thoại “이음” (“Ieum”) ngay trong những dịch vụ quen thuộc như tìm kiếm và mua sắm. Không cần cài đặt: chỉ cần đăng nhập bằng tài khoản Kakao trên trình duyệt là hỏi được.',
      steps: [
        ['Chạm nút “Mở 이음큐브”', 'Đó là nút màu xanh trong mục **Bắt đầu ngay** của trang này. Nút sẽ mở trang 이음큐브 trên cổng thông tin Daum trong cửa sổ mới.'],
        ['Đăng nhập bằng tài khoản Kakao', 'Nếu dùng KakaoTalk, bạn đã có sẵn tài khoản Kakao.',
          ['Ở màn hình “로그인 후 이음큐브를 사용할 수 있어요” (đăng nhập để dùng 이음큐브), chạm vào nút màu xanh **[로그인]** (đăng nhập).',
           'Nhập **tài khoản Kakao (email hoặc số điện thoại)** và **mật khẩu** bạn dùng cho KakaoTalk. Nếu có điện thoại bên cạnh, bạn cũng có thể **đăng nhập bằng mã QR**.',
           'Đăng nhập xong, bạn sẽ tự động quay lại trang 이음큐브.'],
          null, 'Chưa có tài khoản Kakao? Hãy tạo trước bằng nút **[회원가입]** (đăng ký) trên màn hình đăng nhập.'],
        ['Hỏi bằng câu đầy đủ', 'Hãy viết như khi hỏi bạn bè, đừng chỉ gõ từ khóa. Ví dụ: “Bây giờ đi đến ga Seoul cách nào nhanh nhất?”'],
        ['Đọc câu trả lời đã tóm tắt', 'Câu trả lời được sắp xếp dựa trên thông tin thời gian thực. Nếu chưa đủ, hãy hỏi tiếp “Nói chi tiết hơn nhé”.']
      ],
      links: { ios: ['Mở 이음큐브', 'Daum, web di động'], android: ['Mở 이음큐브', 'Daum, web di động'], pc: ['Mở 이음큐브', 'Daum, web · PC/Mac'] },
      chips: [['Đời sống', 'tìm kiếm thời gian thực, TV'], ['Công', 'tư vấn dựa trên mua sắm công (나라장터) và trợ lý công dân (국민비서)'], ['Đặc biệt', 'bất động sản, giáo dục, giao thông']],
      start: 'Đăng nhập tài khoản Kakao trên web Daum (không cần cài đặt)', call: 'Hỏi bằng câu đầy đủ trên trình duyệt', good: 'Cần thông tin thời gian thực như giao thông, bất động sản'
    }
  },
  // [chủ đề, câu hỏi, dịch vụ, câu hỏi tiếng Hàn để chép]
  qs: [
    ['Trợ cấp', 'Tôi có được nhận hỗ trợ tiền thuê nhà cho thanh niên không?', 'kakao', '청년 월세 지원 받을 수 있는지 알려 줘'],
    ['Trợ cấp', 'Bố mẹ tôi có thể nhận những phúc lợi người cao tuổi nào?', 'kakao', '우리 부모님이 받을 수 있는 노인 복지 혜택 알려 줘'],
    ['Trợ cấp', 'Làm sao để xem số tiền lương hưu quốc gia dự kiến?', 'kakao', '국민연금 예상 수령액은 어떻게 확인해?'],
    ['Đi lại', 'Bây giờ đi đến ga Seoul cách nào nhanh nhất?', 'search', '지금 서울역까지 가장 빨리 가는 방법 알려 줘'],
    ['Đi lại', 'Cho tôi biết giờ tàu KTX đi Busan sáng thứ Bảy này', 'phone', '이번 주 토요일 오전에 부산 가는 KTX 시간 알려 줘'],
    ['Đi lại', 'Gợi ý chỗ gần đây hợp để đưa con đi chơi cuối tuần', 'search', '주말에 아이랑 가기 좋은 가까운 곳 추천해 줘'],
    ['Đặt chỗ & việc vặt', 'Gọi đến nhà hàng quen và đặt bàn 4 người lúc 6 giờ tối thứ Bảy', 'phone', '단골 식당에 전화해서 토요일 저녁 6시 4명 예약해 줘'],
    ['Đặt chỗ & việc vặt', 'Gọi điện giúp tôi đặt lịch nha sĩ sáng mai', 'phone', '내일 오전에 치과 예약 전화 좀 대신 걸어 줘'],
    ['Sức khỏe & đời sống', 'Khi đau đầu gối, tôi có thể tập những bài nào ở nhà?', 'kakao', '무릎이 아플 때 집에서 할 수 있는 운동 알려 줘'],
    ['Sức khỏe & đời sống', 'Hãy liệt kê theo thứ tự những việc cần làm khi chuyển nhà', 'search', '이사할 때 해야 할 일을 순서대로 알려 줘'],
    ['Việc làm & học tập', 'Tìm giúp tôi các chương trình việc làm phù hợp với độ tuổi của tôi', 'phone', '내 나이에 지원할 수 있는 취업 프로그램 찾아 줘'],
    ['Việc làm & học tập', 'Khi quyết toán thuế cuối năm cần lưu ý những gì?', 'kakao', '연말정산 때 꼭 챙겨야 할 것 알려 줘']
  ]
};

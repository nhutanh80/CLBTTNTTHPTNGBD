import type {
  AchievementItem,
  ActivityItem,
  BoardMember,
  ClubConfig,
  EventAlbumItem,
  FaqItem,
  ProjectItem,
  ResourceFolder,
  TestimonialItem,
  TipArticle,
  WeeklyScheduleSlot,
} from '../types/club';

export const CLUB_IMAGES = {
  heroLab: '/src/assets/images/hero_it_club_lab_1798337408610.jpg',
  workshopCode: '/src/assets/images/activity_workshop_code_1798337408931.jpg',
  iotRobotics: '/src/assets/images/activity_iot_robotics_1798337408241.jpg',
  designCanva: '/src/assets/images/activity_design_canva_1798337409878.jpg',
  hackathonTeam: '/src/assets/images/activity_hackathon_team_1798337409960.jpg',
} as const;

export const IMAGE_PRESETS = [
  { label: 'Phòng máy tính CLB', url: CLUB_IMAGES.heroLab },
  { label: 'Workshop lập trình', url: CLUB_IMAGES.workshopCode },
  { label: 'Dự án IoT & Phần cứng', url: CLUB_IMAGES.iotRobotics },
  { label: 'Thiết kế Canva & Đồ họa', url: CLUB_IMAGES.designCanva },
  { label: 'Đội tuyển thi Tin học', url: CLUB_IMAGES.hackathonTeam },
];

export const DEFAULT_CLUB_CONFIG: ClubConfig = {
  registrationFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLScExampleNTInformatics2026/viewform',
  driveResourcesUrl:
    'https://drive.google.com/drive/folders/1ExampleNTInformaticsResources?usp=sharing',
  driveAlbumUrl:
    'https://drive.google.com/drive/folders/1ExampleNTInformaticsGallery?usp=sharing',
  youtubeVideoUrl: '',
  email: 'clbtinhoc.ntbd@gmail.com',
  fanpageUrl: 'https://facebook.com/clbtinhoc.thptnguyentrai.bd',
  zaloUrl: 'https://zalo.me/g/clbtinhoc-ntbd',
  meetingSchedule: 'Thứ Tư & Thứ Bảy hằng tuần (16:15 – 17:45)',
  meetingRoom: 'Phòng Tin học 02 – Dãy B, THPT Nguyễn Trãi, Bình Dương',
};

export const KEY_STATS = [
  { value: '120+', label: 'Thành viên tích cực qua 6 thế hệ' },
  { value: '38', label: 'Giải thưởng Tin học cấp Tỉnh & Quốc gia' },
  { value: '24', label: 'Dự án mã nguồn, web, đồ họa & IoT' },
  { value: '2', label: 'Buổi sinh hoạt cố định mỗi tuần' },
];

export const CLUB_DOMAINS = [
  {
    index: '01',
    title: 'Lập trình & Thuật toán',
    description:
      'Làm chủ nền tảng C++, Python, cấu trúc dữ liệu, giải thuật và xây dựng ứng dụng web HTML/CSS/JS từ cơ bản đến đội tuyển học sinh giỏi.',
    focus: 'C++ · Python · Web · Thi HSG',
  },
  {
    index: '02',
    title: 'Canva & Thiết kế đồ họa',
    description:
      'Tư duy bố cục, phối màu, typography và sản xuất ấn phẩm truyền thông số, poster sự kiện, slide thuyết trình và nhận diện câu lạc bộ.',
    focus: 'Canva · Figma · Poster · UI/UX',
  },
  {
    index: '03',
    title: 'AI & Phần cứng IoT',
    description:
      'Ứng dụng trí tuệ nhân tạo vào học tập có trách nhiệm, đồng thời lắp ráp mô hình Arduino/ESP32 giải quyết bài toán lớp học thông minh.',
    focus: 'Arduino · ESP32 · Cảm biến · AI Tools',
  },
  {
    index: '04',
    title: 'Truyền thông & Nội dung số',
    description:
      'Quản trị Fanpage, viết bài tổng kết sự kiện, chụp ảnh – quay dựng video recap và lan tỏa các sân chơi công nghệ đến toàn trường.',
    focus: 'Content · Chụp ảnh · Video Recap',
  },
];

export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: 'bm-1',
    name: 'Nguyễn Minh Quân',
    initials: 'MQ',
    role: 'Chủ nhiệm Câu lạc bộ',
    className: '12A1',
    department: 'Ban Điều hành & Lập trình',
    quote:
      'Điều quan trọng nhất khi vào CLB không phải bạn đã code giỏi hay chưa, mà là sự tò mò muốn tự tay làm ra sản phẩm đầu tiên.',
    accentTone: 'bg-blue-700 text-white',
  },
  {
    id: 'bm-2',
    name: 'Trần Ngọc Khánh Vy',
    initials: 'KV',
    role: 'Phó Chủ nhiệm (Truyền thông)',
    className: '12A4',
    department: 'Ban Thiết kế & Truyền thông',
    quote:
      'Một sản phẩm công nghệ tốt luôn cần cách kể chuyện rõ ràng và giao diện dễ hiểu để chạm đến người dùng thật.',
    accentTone: 'bg-slate-900 text-white',
  },
  {
    id: 'bm-3',
    name: 'Lê Hoàng Gia Bảo',
    initials: 'GB',
    role: 'Trưởng ban Chuyên môn',
    className: '11A2',
    department: 'Ban Lập trình & Thuật toán',
    quote:
      'Học thuật toán cùng nhau giúp bài khó bớt khô khan hơn rất nhiều. Mỗi buổi sửa bài tại phòng máy là một lần tiến bộ rõ rệt.',
    accentTone: 'bg-sky-700 text-white',
  },
  {
    id: 'bm-4',
    name: 'Phạm Thùy Dương',
    initials: 'TD',
    role: 'Trưởng ban Dự án IoT & AI',
    className: '11A5',
    department: 'Ban AI & Phần cứng',
    quote:
      'Từ những sợi dây cảm biến nhỏ trên bàn học, tụi mình muốn mang công nghệ giải quyết trực tiếp nhu cầu tại trường Nguyễn Trãi.',
    accentTone: 'bg-slate-700 text-white',
  },
];

export const WEEKLY_SCHEDULE: WeeklyScheduleSlot[] = [
  {
    id: 'sch-1',
    day: 'Thứ Tư',
    time: '16:15 – 17:45',
    group: 'Lập trình & Thuật toán',
    room: 'Phòng Tin học 02 – Dãy B',
    topic: 'Thực hành C++ / Python, ôn tập giải thuật & phát triển Web',
  },
  {
    id: 'sch-2',
    day: 'Thứ Bảy',
    time: '08:30 – 10:30',
    group: 'Thiết kế, AI/IoT & Dự án',
    room: 'Phòng Tin học 02 – Dãy B',
    topic: 'Workshop Canva/Figma, lắp ráp cảm biến ESP32 & họp ban Truyền thông',
  },
  {
    id: 'sch-3',
    day: 'Chủ Nhật (2 tuần/lần)',
    time: '19:30 – 21:00',
    group: 'Toàn thể thành viên',
    room: 'Trực tuyến (Google Meet)',
    topic: 'Luyện đề Contest nội bộ, chia sẻ công cụ học tập & chữa bài',
  },
];

export const SEED_ACTIVITIES: ActivityItem[] = [
  {
    id: 'seed-workshop-cpp-2026',
    title: 'Workshop Nhập môn C++ & Tư duy giải thuật cho học sinh khối 10',
    summary:
      'Hơn 45 bạn tân thành viên cùng thực hành giải 6 bài toán cơ bản và làm quen với môi trường chấm bài tự động tại phòng máy 02.',
    content:
      'Buổi workshop mở đầu học kỳ I năm học 2025–2026 thu hút đông đảo học sinh khối 10 chưa từng tiếp xúc lập trình. Các anh chị ban Chuyên môn hướng dẫn từng bước từ cài đặt IDE, viết chương trình đầu tiên, đọc lỗi biên dịch đến kỹ thuật chia nhỏ bài toán.\n\nCuối buổi, mỗi nhóm 3 bạn hoàn thành thử thách mini-contest trong 30 phút với những phần quà lưu niệm của câu lạc bộ. Toàn bộ slide bài giảng và bộ đề thực hành đã được cập nhật trong mục Tài liệu học tập để thành viên ôn lại bất cứ lúc nào.',
    category: 'Workshop',
    schoolYear: '2025-2026',
    eventDate: '2026-10-18',
    location: 'Phòng Tin học 02 – Dãy B',
    imageUrl: CLUB_IMAGES.workshopCode,
    authorId: 'seed-admin',
    authorName: 'Ban Chuyên môn',
    featured: true,
    source: 'seed',
    createdAtMs: 1792281600000,
  },
  {
    id: 'seed-iot-smart-class-2026',
    title: 'Buổi trải nghiệm lắp ráp trạm đo nhiệt độ – độ ẩm lớp học với ESP32',
    summary:
      'Thành viên ban AI & IoT cùng thử nghiệm cảm biến DHT11, màn hình OLED và đẩy dữ liệu môi trường theo thời gian thực lên trình duyệt.',
    content:
      'Nằm trong chuỗi hoạt động ứng dụng thực tế, buổi thực hành giúp học sinh hiểu nguyên lý hoạt động của vi điều khiển ESP32, cách đấu nối breadboard an toàn và đọc tín hiệu từ cảm biến DHT11.\n\nSau 90 phút, 4 nhóm đều hoàn thiện mô hình hiển thị trực tiếp nhiệt độ, độ ẩm trên màn hình OLED mini và đồng bộ biểu đồ theo dõi trên máy tính xách tay. Dự án tiếp tục được nâng cấp để đặt thử nghiệm tại thư viện trường vào học kỳ II.',
    category: 'Offline',
    schoolYear: '2025-2026',
    eventDate: '2026-11-07',
    location: 'Phòng Tin học 02 – Dãy B',
    imageUrl: CLUB_IMAGES.iotRobotics,
    authorId: 'seed-admin',
    authorName: 'Phạm Thùy Dương',
    featured: true,
    source: 'seed',
    createdAtMs: 1794009600000,
  },
  {
    id: 'seed-design-poster-2026',
    title: 'Chuyên đề Thiết kế poster sự kiện & bố cục hình ảnh trên Canva',
    summary:
      'Cùng phân tích nguyên tắc lưới, độ tương phản màu sắc và thực hành thiết kế bộ ấn phẩm truyền thông cho ngày hội STEM của trường.',
    content:
      'Đội ngũ ban Thiết kế & Truyền thông đã chia sẻ bộ quy chuẩn màu sắc, cách chọn cặp font chữ hỗ trợ đầy đủ dấu tiếng Việt và quy trình góp ý thiết kế chuyên nghiệp. Mỗi bạn được thực hành chỉnh sửa một poster hoàn chỉnh từ bản phác thảo tay đến bản xuất file in ấn.\n\nCác thiết kế xuất sắc nhất sẽ được chọn làm ấn phẩm truyền thông chính thức cho chuỗi sự kiện tháng Thanh niên 2026 của đoàn trường THPT Nguyễn Trãi.',
    category: 'Workshop',
    schoolYear: '2025-2026',
    eventDate: '2026-09-26',
    location: 'Phòng Đa năng – Dãy A',
    imageUrl: CLUB_IMAGES.designCanva,
    authorId: 'seed-admin',
    authorName: 'Trần Ngọc Khánh Vy',
    featured: true,
    source: 'seed',
    createdAtMs: 1790380800000,
  },
  {
    id: 'seed-contest-spring-2025',
    title: 'Cuộc thi Lập trình đồng đội Nguyễn Trãi Code Sprint 2025',
    summary:
      '8 đội thi tranh tài giải 10 bài toán thuật toán theo thể thức đồng đội trong 120 phút căng thẳng nhưng đầy hào hứng.',
    content:
      'Nguyễn Trãi Code Sprint là sân chơi nội bộ thường niên nhằm tạo cơ hội cho các thành viên rèn luyện khả năng phối hợp nhóm, phân chia bài toán theo thế mạnh và kiểm soát thời gian thi đấu.\n\nKết thúc 120 phút, đội ByteMates đã xuất sắc giải đúng 8/10 bài để giành giải Nhất chung cuộc. Buổi tổng kết còn có phần chữa bài chi tiết từ các anh chị từng đạt giải Tin học cấp Tỉnh.',
    category: 'Cuộc thi',
    schoolYear: '2024-2025',
    eventDate: '2025-04-12',
    location: 'Phòng Tin học 01 & 02',
    imageUrl: CLUB_IMAGES.hackathonTeam,
    authorId: 'seed-admin',
    authorName: 'Ban Điều hành CLB',
    featured: false,
    source: 'seed',
    createdAtMs: 1744416000000,
  },
  {
    id: 'seed-teambuilding-2025',
    title: 'Ngày hội Gắn kết & Giải mật thư công nghệ đầu năm học',
    summary:
      'Trò chơi vận động kết hợp giải mã nhị phân, câu đố logic và giao lưu giữa 4 ban chuyên môn tại sân trường.',
    content:
      'Không chỉ ngồi trước màn hình máy tính, các buổi Teambuilding giúp thành viên khối 10, 11 và 12 hiểu nhau hơn qua những thử thách đòi hỏi tư duy nhanh và tinh thần đồng đội. Bốn trạm trò chơi gồm Giải mã Caesar, Ghép sơ đồ thuật toán, Truyền tin nhị phân và Trắc nghiệm công nghệ.\n\nHoạt động khép lại với buổi chia sẻ mục tiêu năm học mới và phát áo đồng phục câu lạc bộ cho thế hệ thành viên mới.',
    category: 'Teambuilding',
    schoolYear: '2024-2025',
    eventDate: '2024-11-16',
    location: 'Sân trường THPT Nguyễn Trãi',
    imageUrl: CLUB_IMAGES.heroLab,
    authorId: 'seed-admin',
    authorName: 'Ban Truyền thông',
    featured: false,
    source: 'seed',
    createdAtMs: 1731715200000,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    schoolYear: '2025-2026',
    rank: 'Giải Nhất',
    competition: 'Hội thi Tin học trẻ tỉnh Bình Dương – Bảng C (Phần mềm sáng tạo)',
    level: 'Cấp Tỉnh',
    recipient: 'Nguyễn Minh Quân & Phạm Thùy Dương',
    className: '12A1, 11A5',
    note: 'Ứng dụng theo dõi lịch tự học và nhắc ôn tập thông minh dành cho học sinh THPT.',
  },
  {
    id: 'ach-2',
    schoolYear: '2025-2026',
    rank: 'Giải Nhì',
    competition: 'Kỳ thi chọn Học sinh giỏi THPT môn Tin học',
    level: 'Cấp Tỉnh',
    recipient: 'Lê Hoàng Gia Bảo',
    className: '11A2',
    note: 'Đạt điểm tối đa ở bài toán quy hoạch động và đồ thị ngắn nhất.',
  },
  {
    id: 'ach-3',
    schoolYear: '2025-2026',
    rank: 'Giải Ba',
    competition: 'Cuộc thi Thiết kế ấn phẩm số & Truyền thông học đường',
    level: 'Cấp Tỉnh',
    recipient: 'Trần Ngọc Khánh Vy',
    className: '12A4',
    note: 'Bộ infographic hướng dẫn an toàn không gian mạng cho học sinh.',
  },
  {
    id: 'ach-4',
    schoolYear: '2024-2025',
    rank: 'Giải Ba',
    competition: 'Hội thi Tin học trẻ Khu vực phía Nam – Bảng B',
    level: 'Khu vực',
    recipient: 'Nguyễn Minh Quân',
    className: '11A1',
    note: 'Đại diện đội tuyển tỉnh tham dự vòng khu vực miền Nam.',
  },
  {
    id: 'ach-5',
    schoolYear: '2024-2025',
    rank: 'Giải Nhì',
    competition: 'Cuộc thi Khoa học Kỹ thuật dành cho học sinh trung học',
    level: 'Cấp Tỉnh',
    recipient: 'Nhóm IoT NT-SmartLab',
    className: '11A2, 11A5',
    note: 'Mô hình cảnh báo chất lượng không khí phòng học bằng ESP32 và cảm biến.',
  },
  {
    id: 'ach-6',
    schoolYear: '2024-2025',
    rank: 'Khuyến khích',
    competition: 'Olympic Tin học Miền Trung – Tây Nguyên (mở rộng)',
    level: 'Cấp Quốc gia',
    recipient: 'Đội tuyển thuật toán CLB Tin học',
    className: '10A1, 11A1, 12A2',
    note: 'Thành tích đồng đội nổi bật lần đầu tham dự bảng không chuyên.',
  },
  {
    id: 'ach-7',
    schoolYear: '2023-2024',
    rank: 'Giải Nhất',
    competition: 'Kỳ thi chọn Học sinh giỏi THPT môn Tin học',
    level: 'Cấp Tỉnh',
    recipient: 'Vũ Đức Anh (Cựu chủ nhiệm)',
    className: '12A1',
    note: 'Thủ khoa môn Tin học cụm trường THPT tỉnh Bình Dương.',
  },
  {
    id: 'ach-8',
    schoolYear: '2023-2024',
    rank: 'Giải Nhì',
    competition: 'Ngày hội STEM – Sáng tạo học đường',
    level: 'Cấp Trường',
    recipient: 'Nhóm Web Học liệu Nguyễn Trãi',
    className: '11A3, 11A4',
    note: 'Cổng chia sẻ đề cương ôn thi giữa kỳ và cuối kỳ cho các tổ bộ môn.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'prj-1',
    title: 'Bộ thư viện cấu trúc dữ liệu & mẫu code thi HSG (C++)',
    category: 'C++/Python',
    description:
      'Tổng hợp các mẫu cài đặt Segment Tree, Dijkstra, Quy hoạch động và thuật toán chuỗi có chú thích tiếng Việt dễ hiểu.',
    authors: 'Lê Hoàng Gia Bảo, Nguyễn Minh Quân',
    schoolYear: '2025-2026',
    stack: 'C++17 · STL · Markdown',
    linkUrl: 'https://github.com/nt-informatics/cpp-templates',
    linkLabel: 'Xem mã nguồn',
    imageUrl: CLUB_IMAGES.workshopCode,
  },
  {
    id: 'prj-2',
    title: 'Trạm giám sát nhiệt độ & độ ẩm thư viện ESP32',
    category: 'IoT',
    description:
      'Thiết bị nhỏ gọn đọc cảm biến DHT11 mỗi 10 giây, hiển thị trực tiếp trên OLED và gửi cảnh báo khi độ ẩm vượt ngưỡng.',
    authors: 'Phạm Thùy Dương & Nhóm Phần cứng',
    schoolYear: '2025-2026',
    stack: 'ESP32 · Arduino C · DHT11 · OLED',
    linkUrl: 'https://github.com/nt-informatics/esp32-smart-room',
    linkLabel: 'Tải sơ đồ & code',
    imageUrl: CLUB_IMAGES.iotRobotics,
  },
  {
    id: 'prj-3',
    title: 'Bộ nhận diện & Poster Ngày hội Công nghệ học đường',
    category: 'Canva/Poster',
    description:
      'Hệ thống 12 mẫu poster, standee, khung avatar và slide thuyết trình đồng bộ theo phong cách tối giản hiện đại.',
    authors: 'Trần Ngọc Khánh Vy, Đỗ Hải Yến',
    schoolYear: '2025-2026',
    stack: 'Canva · Figma · PNG/PDF Print',
    linkUrl: 'https://drive.google.com/drive/folders/1ExampleNTInformaticsGallery',
    linkLabel: 'Mở bộ mẫu',
    imageUrl: CLUB_IMAGES.designCanva,
  },
  {
    id: 'prj-4',
    title: 'Trang web tra cứu thời khóa biểu & lịch phòng máy',
    category: 'Web',
    description:
      'Ứng dụng web nhẹ giúp học sinh xem lịch sử dụng phòng Tin học, sự kiện CLB và tải nhanh đề cương trên điện thoại.',
    authors: 'Nguyễn Minh Quân, Bùi Tuấn Kiệt',
    schoolYear: '2024-2025',
    stack: 'HTML5 · CSS3 · JavaScript',
    linkUrl: 'https://github.com/nt-informatics/nt-lab-schedule',
    linkLabel: 'Xem bản chạy thử',
    imageUrl: CLUB_IMAGES.heroLab,
  },
  {
    id: 'prj-5',
    title: 'Mini-game ôn tập từ vựng & phím tắt Tin học THPT',
    category: 'Game học tập',
    description:
      'Trò chơi trắc nghiệm tốc độ viết bằng Python Pygame hỗ trợ học sinh lớp 10 ghi nhớ lệnh cơ bản và phím tắt văn phòng.',
    authors: 'Võ Minh Trí, Hồ Ngọc Trâm',
    schoolYear: '2024-2025',
    stack: 'Python 3 · Pygame · JSON',
    linkUrl: 'https://github.com/nt-informatics/shortcut-quiz-game',
    linkLabel: 'Tải mã nguồn',
    imageUrl: CLUB_IMAGES.hackathonTeam,
  },
  {
    id: 'prj-6',
    title: 'Công cụ tự động kiểm tra test case bài tập Python',
    category: 'C++/Python',
    description:
      'Script nhỏ hỗ trợ ban Chuyên môn so sánh đầu ra của học sinh với bộ test mẫu và báo lỗi định dạng dòng nhanh chóng.',
    authors: 'Lê Hoàng Gia Bảo',
    schoolYear: '2024-2025',
    stack: 'Python · CLI · Diff Engine',
    linkUrl: 'https://github.com/nt-informatics/auto-grader-lite',
    linkLabel: 'Xem hướng dẫn',
    imageUrl: CLUB_IMAGES.workshopCode,
  },
];

export const EVENT_ALBUMS: EventAlbumItem[] = [
  {
    id: 'alb-1',
    schoolYear: '2025-2026',
    title: 'Khoảnh khắc Workshop Lập trình & IoT học kỳ I',
    description:
      'Bộ ảnh độ phân giải cao lưu giữ các buổi thực hành phòng máy, sản phẩm ESP32 và phần thuyết trình nhóm.',
    mediaType: 'Google Drive',
    url: 'https://drive.google.com/drive/folders/1ExampleAlbum20252026',
    itemCountLabel: '86 ảnh · HD',
    coverUrl: CLUB_IMAGES.workshopCode,
  },
  {
    id: 'alb-2',
    schoolYear: '2025-2026',
    title: 'Video Recap hoạt động CLB Tin Học 2025–2026',
    description:
      'Thước phim ngắn giới thiệu không khí sinh hoạt thường tuần, chia sẻ từ các thành viên và dấu ấn dự án.',
    mediaType: 'YouTube',
    url: 'https://www.youtube.com/results?search_query=CLB+Tin+Hoc+THPT+Nguyen+Trai+Binh+Duong',
    itemCountLabel: 'Video · 03:45',
    coverUrl: CLUB_IMAGES.heroLab,
  },
  {
    id: 'alb-3',
    schoolYear: '2024-2025',
    title: 'Album Code Sprint & Lễ trao giải nội bộ 2025',
    description:
      'Hình ảnh đội thi tập trung giải đề, phần chữa bài của cựu học sinh và khoảnh khắc nhận giấy khen cuối năm.',
    mediaType: 'Google Drive',
    url: 'https://drive.google.com/drive/folders/1ExampleAlbum20242025',
    itemCountLabel: '112 ảnh · HD',
    coverUrl: CLUB_IMAGES.hackathonTeam,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'tes-1',
    name: 'Đỗ Hải Yến',
    role: 'Thành viên ban Thiết kế',
    className: '11A3',
    quote:
      'Trước khi vào CLB mình chỉ biết dùng Canva rất cơ bản. Sau hai tháng sinh hoạt cùng mọi người, mình đã tự tin làm toàn bộ bộ poster cho sự kiện của lớp và trường.',
  },
  {
    id: 'tes-2',
    name: 'Bùi Tuấn Kiệt',
    role: 'Thành viên ban Lập trình',
    className: '10A2',
    quote:
      'Từ một bạn lớp 10 chưa hiểu vòng lặp là gì, nhờ các buổi kèm cặp thứ Tư mỗi tuần mình đã tự xây dựng được trang web đầu tiên và đạt điểm cao môn Tin học kỳ I.',
  },
  {
    id: 'tes-3',
    name: 'Vũ Đức Anh',
    role: 'Cựu Chủ nhiệm (Khóa 2021–2024)',
    className: 'Sinh viên CNTT',
    quote:
      'Thói quen viết code sạch, làm việc nhóm và thuyết trình trước đám đông đều bắt đầu từ phòng Tin học 02 của trường Nguyễn Trãi.',
  },
];

export const TIP_ARTICLES: TipArticle[] = [
  {
    id: 'tip-1',
    title: '5 mẹo tránh lỗi sai vặt khi làm bài thi C++ và Python',
    category: 'Ôn thi HSG',
    readTime: '4 phút đọc',
    date: '2026-10-12',
    author: 'Lê Hoàng Gia Bảo',
    excerpt:
      'Những lỗi kinh điển như tràn số nguyên int, quên làm sạch bộ nhớ hay đọc nhầm giới hạn đề bài và cách phòng tránh nhanh.',
    body: [
      'Trong phòng thi học sinh giỏi, việc mất điểm vì lỗi kỹ thuật đáng tiếc còn phổ biến hơn cả không tìm ra hướng giải thuật. Trước khi nộp bài, hãy luôn dành 5 phút kiểm tra danh sách lỗi cơ bản.',
      '1. Luôn ước lượng giá trị lớn nhất của đáp án: nếu có khả năng vượt 2 tỷ, chuyển sang dùng `long long` trong C++ ngay từ đầu thay vì chờ báo lỗi WA.',
      '2. Đọc kỹ yêu cầu nhập xuất: kiểm tra xem bài yêu cầu nhập từ bàn phím hay đọc/ghi tệp `.INP` / `.OUT`, đồng thời soát lại dấu cách thừa ở cuối dòng.',
      '3. Tự tạo ít nhất 3 bộ test biên (n = 0, n = 1, n lớn nhất có thể) để kiểm tra xem vòng lặp có bị chạy quá thời gian (TLE) hay lỗi truy cập mảng.',
      '4. Đặt tên biến ngắn gọn nhưng rõ nghĩa để khi gỡ lỗi lúc gần hết giờ không bị nhầm lẫn giữa chỉ số hàng và chỉ số cột.',
    ],
  },
  {
    id: 'tip-2',
    title: 'Dùng công cụ AI để học lập trình mà không bị lệ thuộc',
    category: 'Công cụ số & AI',
    readTime: '5 phút đọc',
    date: '2026-10-28',
    author: 'Nguyễn Minh Quân',
    excerpt:
      'Cách đặt câu hỏi gợi ý tư duy, nhờ AI giải thích lỗi biên dịch và tự kiểm chứng kiến thức thay vì sao chép nguyên lời giải.',
    body: [
      'AI là người bạn đồng hành rất tốt nếu bạn xem đó như một gia sư gợi ý, không phải cỗ máy làm bài hộ. Khi gặp bài khó, hãy thử tự suy nghĩ tối thiểu 15–20 phút trước khi hỏi.',
      'Thay vì dán đề bài và xin code hoàn chỉnh, hãy hỏi: "Tôi đang giải bài này theo hướng dùng mảng đánh dấu nhưng bị quá thời gian với n = 10^5. Gợi ý giúp tôi cấu trúc dữ liệu phù hợp hơn (không cần viết code)."',
      'Khi gặp lỗi biên dịch, hãy yêu cầu giải thích nguyên nhân gốc rễ của dòng báo lỗi bằng ví dụ ngắn. Sau khi hiểu và tự sửa xong, hãy đóng cửa sổ chat và thử code lại một bài tương tự.',
    ],
  },
  {
    id: 'tip-3',
    title: 'Phím tắt Word, Excel và PowerPoint giúp làm bài nhanh gấp đôi',
    category: 'Mẹo Tin học',
    readTime: '3 phút đọc',
    date: '2026-09-20',
    author: 'Trần Ngọc Khánh Vy',
    excerpt:
      'Tổng hợp các tổ hợp phím thực dụng nhất cho học sinh khi soạn báo cáo, xử lý bảng điểm và trình bày slide thuyết trình.',
    body: [
      'Nắm vững một vài tổ hợp phím giúp tiết kiệm rất nhiều thời gian khi làm bài tập nhóm hoặc bài thực hành Tin học văn phòng trên lớp.',
      '• `Ctrl + Shift + V` (hoặc `Ctrl + Alt + V`): Dán văn bản thuần không kéo theo font chữ và màu nền lỗi từ trang web.',
      '• `Ctrl + Shift + L` trong Excel: Bật/tắt nhanh bộ lọc dữ liệu cho bảng tính.',
      '• `Alt + =` trong Excel: Tự động điền hàm SUM cho cột số liệu phía trên.',
      '• `Ctrl + D` trong PowerPoint: Nhân bản đối tượng giữ nguyên khoảng cách căn đều để thiết kế slide nhanh và ngay ngắn hơn.',
    ],
  },
  {
    id: 'tip-4',
    title: 'Quy tắc phối màu 60–30–10 khi thiết kế poster sự kiện học đường',
    category: 'Mẹo Tin học',
    readTime: '4 phút đọc',
    date: '2026-11-02',
    author: 'Đỗ Hải Yến',
    excerpt:
      'Bí quyết giữ poster rõ chữ, thoáng mắt và chuyên nghiệp ngay cả khi bạn mới bắt đầu làm quen với Canva.',
    body: [
      'Lỗi thường gặp nhất của người mới là chọn quá nhiều màu rực rỡ và phông chữ uốn lượn khiến thông tin chính (tên sự kiện, thời gian, địa điểm) khó đọc trên điện thoại.',
      'Áp dụng quy tắc 60–30–10: 60% diện tích là màu nền trung tính sáng hoặc tối dịu mắt; 30% là màu cấu trúc cho hình ảnh/khối thông tin; 10% còn lại là màu nhấn cho nút đăng ký hoặc tiêu đề quan trọng.',
      'Ngoài ra, hãy giới hạn tối đa 2 kiểu phông chữ trên cùng một ấn phẩm và luôn kiểm tra độ tương phản chữ/nền trước khi xuất ảnh.',
    ],
  },
];

export const RESOURCE_FOLDERS: ResourceFolder[] = [
  {
    id: 'res-cpp',
    subject: 'Lập trình C++ & Thuật toán',
    level: 'Cơ bản đến Ôn thi HSG',
    description:
      'Slide nhập môn, chuyên đề mảng/xâu/STL, quy hoạch động, đồ thị và 120+ bài tập có test mẫu kèm hướng dẫn.',
    itemCount: '48 tài liệu',
    updatedLabel: 'Cập nhật 10/2026',
    driveUrl: 'https://drive.google.com/drive/folders/1ExampleDriveCpp',
    accessLabel: 'Chỉ xem',
  },
  {
    id: 'res-python',
    subject: 'Python ứng dụng & Tự động hóa',
    level: 'Lớp 10 – 12',
    description:
      'Giáo trình thực hành Python cơ bản, xử lý tệp CSV/JSON, làm game đơn giản với Pygame và bài tập luyện tư duy.',
    itemCount: '32 tài liệu',
    updatedLabel: 'Cập nhật 10/2026',
    driveUrl: 'https://drive.google.com/drive/folders/1ExampleDrivePython',
    accessLabel: 'Chỉ xem',
  },
  {
    id: 'res-web',
    subject: 'Thiết kế Web (HTML / CSS / JS)',
    level: 'Người mới bắt đầu',
    description:
      'Tài liệu tự học dựng giao diện responsive, Flexbox/Grid, tương tác DOM cơ bản và mẫu project cá nhân.',
    itemCount: '26 tài liệu',
    updatedLabel: 'Cập nhật 09/2026',
    driveUrl: 'https://drive.google.com/drive/folders/1ExampleDriveWeb',
    accessLabel: 'Chỉ xem',
  },
  {
    id: 'res-office',
    subject: 'Tin học văn phòng (Word / Excel / PPT)',
    level: 'Thực hành học đường',
    description:
      'Mẫu báo cáo định dạng chuẩn, bài tập hàm Excel thường gặp, bộ bố cục slide thuyết trình gọn gàng.',
    itemCount: '29 tài liệu',
    updatedLabel: 'Cập nhật 11/2026',
    driveUrl: 'https://drive.google.com/drive/folders/1ExampleDriveOffice',
    accessLabel: 'Chỉ xem',
  },
  {
    id: 'res-design',
    subject: 'Canva & Tư duy thiết kế',
    level: 'Ban Truyền thông',
    description:
      'Checklist thiết kế poster, gợi ý cặp font Việt hóa miễn phí, hướng dẫn phối màu và xuất file ảnh sắc nét.',
    itemCount: '19 tài liệu',
    updatedLabel: 'Cập nhật 09/2026',
    driveUrl: 'https://drive.google.com/drive/folders/1ExampleDriveDesign',
    accessLabel: 'Chỉ xem',
  },
  {
    id: 'res-iot',
    subject: 'Arduino / ESP32 & Cảm biến cơ bản',
    level: 'Dự án STEM',
    description:
      'Sơ đồ đấu nối breadboard mẫu, code đọc cảm biến nhiệt độ – độ ẩm, tài liệu an toàn điện tử trong phòng lab.',
    itemCount: '15 tài liệu',
    updatedLabel: 'Cập nhật 11/2026',
    driveUrl: 'https://drive.google.com/drive/folders/1ExampleDriveIoT',
    accessLabel: 'Chỉ xem',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Em chưa từng học lập trình trước đây thì có thể tham gia CLB không?',
    answer:
      'Hoàn toàn được! Hơn một nửa thành viên mới mỗi năm bắt đầu từ con số 0. CLB chia nhóm theo trình độ và luôn có các anh chị khóa trên hướng dẫn trực tiếp trong các buổi sinh hoạt.',
  },
  {
    id: 'faq-2',
    question: 'Em không có laptop cá nhân thì có sinh hoạt được không?',
    answer:
      'Được nhé. Toàn bộ buổi sinh hoạt trực tiếp diễn ra tại Phòng Tin học 02 – Dãy B của trường, có sẵn máy tính cài đầy đủ môi trường lập trình và trình duyệt thiết kế.',
  },
  {
    id: 'faq-3',
    question: 'Ngoài lập trình, em thích thiết kế Canva hoặc làm truyền thông thì chọn ban nào?',
    answer:
      'Bạn có thể đăng ký vào Ban Thiết kế & Đồ họa hoặc Ban Truyền thông & Nội dung số. Hai ban này phối hợp trực tiếp với ban Lập trình và IoT để xây dựng sản phẩm và lan tỏa sự kiện CLB.',
  },
  {
    id: 'faq-4',
    question: 'Lịch sinh hoạt có trùng với lịch học chính khóa hoặc ôn thi không?',
    answer:
      'CLB sinh hoạt vào cuối buổi chiều Thứ Tư (16:15 – 17:45) và sáng Thứ Bảy (08:30 – 10:30). Trong hai tuần cao điểm thi giữa kỳ và cuối kỳ, CLB sẽ tạm nghỉ offline để thành viên tập trung ôn bài.',
  },
  {
    id: 'faq-5',
    question: 'Tham gia CLB có mất lệ phí hay yêu cầu phỏng vấn căng thẳng không?',
    answer:
      'CLB không thu phí duy trì hằng tháng. Sau khi điền Google Forms, Ban Chủ nhiệm sẽ hẹn một buổi trò chuyện thân thiện khoảng 10 phút để hiểu sở thích và sắp xếp bạn vào ban phù hợp nhất.',
  },
];

export const JOIN_CRITERIA = [
  'Là học sinh đang theo học tại trường THPT Nguyễn Trãi - Bình Dương (khối 10, 11 hoặc 12).',
  'Yêu thích công nghệ thông tin, lập trình, thiết kế đồ họa, AI/IoT hoặc truyền thông số.',
  'Có tinh thần chủ động học hỏi, tôn trọng tập thể và sắp xếp được thời gian sinh hoạt.',
];

export const JOIN_BENEFITS = [
  'Được kèm cặp lộ trình thực tế về C++, Python, Web, Canva, AI/IoT từ các anh chị khóa trên.',
  'Tham gia xây dựng dự án thật, luyện thi Tin học trẻ / HSG và tích lũy sản phẩm cho hồ sơ cá nhân.',
  'Nhận trọn bộ kho tài liệu học tập chọn lọc trên Google Drive và quyền tham dự workshop nội bộ.',
  'Rèn kỹ năng làm việc nhóm, thuyết trình và kết nối bạn bè cùng đam mê trong toàn trường.',
];

export const RECRUITMENT_STEPS = [
  {
    step: '01',
    title: 'Điền đơn đăng ký trực tuyến',
    detail: 'Hoàn thành Google Forms giới thiệu bản thân và chọn ban chuyên môn bạn quan tâm nhất.',
  },
  {
    step: '02',
    title: 'Trò chuyện làm quen',
    detail: 'Gặp gỡ thân thiện cùng Ban Chủ nhiệm tại phòng máy hoặc online để hiểu mong muốn học tập của bạn.',
  },
  {
    step: '03',
    title: 'Nhận thư mời & xếp nhóm',
    detail: 'Ban Điều hành gửi email xác nhận, mời vào nhóm Zalo CLB và gửi lịch buổi sinh hoạt đầu tiên.',
  },
  {
    step: '04',
    title: 'Sinh hoạt & làm dự án',
    detail: 'Bắt đầu hành trình học tập, tham gia mini-project đầu tiên và trở thành thành viên chính thức.',
  },
];

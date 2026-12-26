import type { AboutText } from './en';

export const aboutVi: AboutText = {
  title: 'Giới thiệu',
  description: 'Khi nào một quán được gọi là có nhiều món chay, và ý nghĩa của các nhãn.',
  heading: 'Giới thiệu về trang này',
  intro:
    'Tôi ăn chay, và ở nhiều nhà hàng tại Houston tôi không biết mình gọi được món gì. Những người khác cũng gặp chuyện này, nên tôi lập danh sách này để mọi người tìm món ăn nhanh hơn. Có nhiều nhà hàng ở đây tôi chưa từng đến. Phần lớn các món được lấy từ thực đơn, trang web của nhà hàng và bài báo, và hầu hết các trang đều có liên kết đến nguồn.',
  labels: {
    heading: 'Ý nghĩa của các nhãn',
    vegetarian:
      'Không có thịt, gia cầm hay hải sản, kể cả nước dùng thịt, nước mắm, dầu hào, mỡ heo và gelatin. Có thể có trứng và sữa.',
    vegan: 'Cũng không có trứng, sữa hay mật ong. Mọi món thuần chay cũng được tính là món chay.',
    friendly: (minOptions) => `Có từ ${minOptions} lựa chọn trở lên cho món chính chay.`,
    limited: (minOptions) => `Có ít hơn ${minOptions} lựa chọn, nhưng vẫn ăn được nếu bạn biết cách gọi món.`,
    none: 'Ở đây không có món chính nào chắc chắn là chay. Trang của quán cho biết cần lưu ý điều gì.',
    allVegetarian: 'Không món nào trong thực đơn có thịt, gia cầm hay hải sản.',
  },
  counting: {
    heading: 'Cách đếm lựa chọn',
    paragraphs: [
      'Mỗi món chính chay là một lựa chọn, và cùng một món với cỡ khác hay loại đạm khác vẫn chỉ tính là một. Món bạn tự kết hợp, như salad hay lẩu, được tính một lần cho mỗi nguyên liệu chay có thể làm thành phần chính, như falafel hay đậu hũ. Khi đó số món chính có thêm dấu cộng, như 2+ món chính.',
      'Một món được tính khi thực đơn ghi là món chay, khi thực đơn không liệt kê thứ gì người ăn chay tránh, hoặc khi nhân viên hay một hướng dẫn ăn chay gần đây nói là được. Nước dùng thịt, mỡ heo và nước mắm thường có trong súp, đậu, cơm và cà ri, nên những món đó cần có câu trả lời rõ ràng trước. Món cần thay đổi vẫn được tính nếu bếp chịu làm.',
    ],
  },
  price: {
    heading: 'Ý nghĩa của mức giá',
    paragraphs: [
      'Ký hiệu cho biết giá thường gặp của một món chính chay, hoặc giá một người ở quán ăn thỏa thích: $ là dưới $15, $$ là từ $15 đến $25, và $$$ là trên $25, chưa gồm thuế và tiền tip.',
      'Đây là ước tính từ thực đơn và các mức giá công khai khác, và các chi nhánh của một chuỗi có thể khác nhau. Quán không có ký hiệu là quán chưa xác nhận được giá.',
    ],
  },
  chains: {
    heading: 'Chuỗi quán',
    paragraphs: [
      'Các chuỗi quán có ở đây để mã zip nào cũng có câu trả lời. Món ăn lấy từ thực đơn, trang web hoặc bảng thành phần của chính chuỗi đó, và mỗi trang đều có liên kết đến nguồn. Món chỉ có ở một số chi nhánh vẫn được liệt kê nhưng không được tính.',
      'Trang này không liên quan đến nhà hàng hay chuỗi quán nào.',
    ],
  },
  ordering: {
    heading: 'Trước khi gọi món',
    paragraphs: [
      'Thực đơn, công thức và đầu bếp có thể thay đổi, nên lần nào bạn cũng hãy nói với nhân viên những thứ mình không ăn. Trang này không nói về dị ứng hay việc dùng chung chảo chiên và vỉ nướng, trừ khi trang của quán có ghi.',
    ],
  },
  translations: {
    heading: 'Ngôn ngữ',
    paragraphs: [
      'Nội dung được viết bằng tiếng Anh và do AI dịch. Trang nào chưa có người kiểm tra bản dịch thì sẽ ghi rõ. Nếu bản dịch khác với trang tiếng Anh, hãy tin trang tiếng Anh.',
    ],
  },
  training: {
    heading: 'Không dùng để huấn luyện AI',
    paragraphs: [
      'Bạn có thể đọc, chia sẻ và chỉnh sửa nội dung của trang này nếu ghi rõ nguồn, không dùng cho mục đích thương mại và công bố bản chỉnh sửa theo cùng điều khoản. Bạn không được dùng nội dung để huấn luyện mô hình AI hoặc đưa vào bộ dữ liệu cho mục đích đó.',
      'Trợ lý AI có thể mở một trang để trả lời câu hỏi của một người, và nên dẫn liên kết đến trang đó.',
    ],
  },
  google: {
    heading: 'Ảnh và điểm đánh giá',
    paragraphs: [
      'Ảnh, số sao, số lượt đánh giá và giờ mở cửa lấy trực tiếp từ Google Maps. Một số ảnh là của nhà hàng, số khác là của khách. Ảnh cho thấy cả nhà hàng, không chỉ các món chay.',
      'Google có thể tính phí trang web này cho các ảnh, nên mỗi người chỉ có một số lượt xem nhất định mỗi ngày. Sau đó, liên kết sẽ mở ảnh trong Google Maps.',
    ],
    terms: 'Điều khoản của Google',
    privacy: 'Chính sách quyền riêng tư của Google',
  },
};

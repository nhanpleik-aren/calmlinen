export type GarmentCategory =
  | 'Tất cả'
  | 'May đo'
  | 'Đầm linen'
  | 'Áo sơ mi'
  | 'Mẫu vải';

export interface ShadeOption {
  name: string;
  hex: string;
}

export interface GarmentSizeSpec {
  size: string;
  chest: string;
  waist: string;
  length: string;
}

export interface LinenProduct {
  id: string;
  name: string;
  category: Exclude<GarmentCategory, 'Tất cả'>;
  price: number;
  gsm: number;
  weaveType: string;
  availability: string;
  image?: string;
  isSwatchFolio?: boolean;
  description: string;
  fitNotes: string;
  careSummary: string;
  shades: ShadeOption[];
  sizes: string[];
  measurements: GarmentSizeSpec[];
}

export interface WeaveSpec {
  gsm: number;
  label: string;
  structure: 'voile' | 'plain' | 'twill';
  subtitle: string;
  description: string;
  fiberLength: string;
  breathability: string;
  drapeProfile: string;
  seasonality: string;
  washingNote: string;
}

const withBase = (assetPath: string): string =>
  `${import.meta.env.BASE_URL}${assetPath.replace(/^\/+/, '')}`;

export const HERO_CAMPAIGN_IMAGE = withBase(
  'src/assets/images/hero_linen_campaign_1797052757889.jpg'
);

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')} ₫`;
}

export const LINEN_PRODUCTS: LinenProduct[] = [
  {
    id: 'kortrijk-blazer',
    name: 'Áo Blazer Linen Dáng Suông',
    category: 'May đo',
    price: 3450000,
    gsm: 245,
    weaveType: '245 GSM Twill Dày Dặn',
    availability: 'Còn hàng',
    image: withBase('src/assets/images/product_linen_blazer_1797052756232.jpg'),
    description:
      'Áo blazer một hàng khuy không lót cắt từ vải linen dệt chéo đã xử lý mềm bằng enzyme. Vai rủ tự nhiên, khuy sừng mộc và đường may bọc viền tinh tế bên trong.',
    fitNotes: 'Phom suông kiến trúc, chuẩn size, dễ phối cùng áo sơ mi hoặc áo thun mỏng.',
    careSummary: 'Giặt hấp hoặc giặt tay nước lạnh; ủi hơi nước khi còn ẩm nhẹ.',
    shades: [
      { name: 'Lanh Mộc', hex: '#CFC5B4' },
      { name: 'Trắng Muối Biển', hex: '#F2F0EB' },
      { name: 'Nâu Đá Slate', hex: '#433E3B' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    measurements: [
      { size: 'XS', chest: '98 cm', waist: '92 cm', length: '71 cm' },
      { size: 'S', chest: '103 cm', waist: '97 cm', length: '73 cm' },
      { size: 'M', chest: '108 cm', waist: '102 cm', length: '75 cm' },
      { size: 'L', chest: '114 cm', waist: '108 cm', length: '77 cm' },
    ],
  },
  {
    id: 'valence-midi-dress',
    name: 'Đầm Midi Linen Xếp Ly',
    category: 'Đầm linen',
    price: 2950000,
    gsm: 195,
    weaveType: '195 GSM Dệt Trơn',
    availability: 'Còn hàng',
    image: withBase('src/assets/images/product_linen_dress_1797052757329.jpg'),
    description:
      'Đầm sát nách dáng chữ A thanh thoát với những đường xếp ly chạy dọc thân trên, xòe nhẹ từ eo. Trang bị túi sườn sâu tiện dụng và khóa kéo ẩn sau lưng.',
    fitNotes: 'Ôm nhẹ phần eo, tùng váy rủ mềm dài ngang bắp chân.',
    careSummary: 'Giặt máy chế độ nhẹ với nước lạnh; phơi râm tự nhiên.',
    shades: [
      { name: 'Trắng Muối Biển', hex: '#F2F0EB' },
      { name: 'Lanh Mộc', hex: '#CFC5B4' },
      { name: 'Rêu Than', hex: '#4E5246' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    measurements: [
      { size: 'XS', chest: '86 cm', waist: '69 cm', length: '122 cm' },
      { size: 'S', chest: '91 cm', waist: '74 cm', length: '124 cm' },
      { size: 'M', chest: '96 cm', waist: '79 cm', length: '126 cm' },
      { size: 'L', chest: '102 cm', waist: '85 cm', length: '128 cm' },
    ],
  },
  {
    id: 'ostend-camp-shirt',
    name: 'Áo Sơ Mi Cổ Danton Rêu Than',
    category: 'Áo sơ mi',
    price: 1850000,
    gsm: 155,
    weaveType: '155 GSM Voile Mỏng Nhẹ',
    availability: 'Còn hàng',
    image: withBase('src/assets/images/product_linen_shirt_1797052757443.jpg'),
    description:
      'Sơ mi linen sợi dài được wash đá nhẹ cho cảm giác mềm mại ngay từ lần mặc đầu tiên. Thiết kế cổ mở thoải mái, hai túi ngực nắp gập và khuy xà cừ tự nhiên.',
    fitNotes: 'Phom rộng thoáng nhẹ, vai trễ vừa phải và tà ngang xẻ nhẹ hai bên.',
    careSummary: 'Giặt nước lạnh; giũ phẳng và treo khô tự nhiên trên móc.',
    shades: [
      { name: 'Rêu Than', hex: '#4E5246' },
      { name: 'Be Cát', hex: '#E4DEC9' },
      { name: 'Trắng Muối Biển', hex: '#F2F0EB' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    measurements: [
      { size: 'S', chest: '108 cm', waist: '106 cm', length: '70 cm' },
      { size: 'M', chest: '114 cm', waist: '112 cm', length: '72 cm' },
      { size: 'L', chest: '120 cm', waist: '118 cm', length: '74 cm' },
      { size: 'XL', chest: '126 cm', waist: '124 cm', length: '76 cm' },
    ],
  },
  {
    id: 'bruges-wide-trousers',
    name: 'Quần Tây Linen Ống Rộng Hai Ly',
    category: 'May đo',
    price: 2350000,
    gsm: 245,
    weaveType: '245 GSM Twill Dày Dặn',
    availability: 'Còn hàng',
    image: withBase('src/assets/images/product_linen_trousers_1797052757743.jpg'),
    description:
      'Quần cạp cao xếp ly đôi may từ linen twill dày giữ phom thẳng đứng khi di chuyển. Cạp bản to kéo dài cài khuy corozo tự nhiên.',
    fitNotes: 'Cạp cao tôn dáng, ống suông rộng dài 79 cm đường may trong.',
    careSummary: 'Giặt lạnh nhẹ nhàng; ủi theo nếp ly trước khi vải còn hơi ẩm.',
    shades: [
      { name: 'Nâu Đá Slate', hex: '#433E3B' },
      { name: 'Lanh Mộc', hex: '#CFC5B4' },
      { name: 'Rêu Than', hex: '#4E5246' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    measurements: [
      { size: 'XS', chest: '—', waist: '67 cm', length: '105 cm' },
      { size: 'S', chest: '—', waist: '72 cm', length: '106 cm' },
      { size: 'M', chest: '—', waist: '77 cm', length: '107 cm' },
      { size: 'L', chest: '—', waist: '83 cm', length: '108 cm' },
    ],
  },
  {
    id: 'ghent-collarless-tunic',
    name: 'Áo Tunic Linen Cổ Xẻ Chữ V',
    category: 'Áo sơ mi',
    price: 1950000,
    gsm: 195,
    weaveType: '195 GSM Dệt Trơn',
    availability: 'Số lượng giới hạn',
    image: withBase('src/assets/images/product_linen_tunic_1797052758314.jpg'),
    description:
      'Áo tunic tối giản cổ xẻ không ve với măng-séc bản rộng tinh xảo và tà áo dài thanh lịch, lý tưởng khi phối cùng quần linen ống suông.',
    fitNotes: 'Dáng suông nhẹ chữ A, tối ưu sự thông thoáng suốt ngày dài.',
    careSummary: 'Giặt máy nước lạnh 30°C; phơi phẳng hoặc treo nơi râm mát.',
    shades: [
      { name: 'Be Cát', hex: '#E4DEC9' },
      { name: 'Trắng Muối Biển', hex: '#F2F0EB' },
      { name: 'Lanh Mộc', hex: '#CFC5B4' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    measurements: [
      { size: 'XS', chest: '96 cm', waist: '98 cm', length: '76 cm' },
      { size: 'S', chest: '101 cm', waist: '103 cm', length: '78 cm' },
      { size: 'M', chest: '106 cm', waist: '108 cm', length: '80 cm' },
      { size: 'L', chest: '112 cm', waist: '114 cm', length: '82 cm' },
    ],
  },
  {
    id: 'atelier-swatch-folio',
    name: 'Bộ Mẫu Vải Calm Linen',
    category: 'Mẫu vải',
    price: 250000,
    gsm: 195,
    weaveType: 'Đủ 3 định lượng 155 / 195 / 245 GSM',
    availability: 'Hoàn tiền khi đặt may',
    isSwatchFolio: true,
    description:
      'Bộ 5 mảnh vải cắt thực tế qua đủ 5 sắc độ đặc trưng và 3 định lượng dệt của Calm Linen. Giá trị bộ mẫu được khấu trừ trực tiếp vào đơn hàng tiếp theo.',
    fitNotes: 'Gồm 5 mảnh 10 × 10 cm: Trắng Muối Biển, Be Cát, Lanh Mộc, Rêu Than và Nâu Đá Slate.',
    careSummary: 'Cảm nhận trực tiếp bề mặt sợi, độ dày và sắc độ dưới ánh sáng tự nhiên trước khi chọn size.',
    shades: [{ name: 'Trọn bộ 5 màu', hex: '#CFC5B4' }],
    sizes: ['Tiêu chuẩn'],
    measurements: [
      { size: 'Bộ mẫu', chest: '5 mảnh vải', waist: '10 × 10 cm', length: '3 định lượng' },
    ],
  },
];

export const WEAVE_SPECS: WeaveSpec[] = [
  {
    gsm: 155,
    label: '155 GSM Voile Thoáng Nhẹ',
    structure: 'voile',
    subtitle: 'Dệt thưa dành riêng cho khí hậu nhiệt đới',
    description:
      'Kéo sợi từ lanh mảnh dài với khoảng hở vi mô giữa sợi dọc và sợi ngang. Xử lý wash đá hai lần để tạo độ mềm rủ tự nhiên cho những ngày nắng ấm tại Sài Gòn.',
    fiberLength: 'Sợi lanh dài 92 cm',
    breathability: 'Thoáng khí cao (380 L/m²·s)',
    drapeProfile: 'Nhẹ bẫng, bay bổng',
    seasonality: 'Mùa nắng nóng quanh năm',
    washingNote: 'Giặt nhẹ ở 30°C; vắt nhẹ và giũ phẳng để giữ nếp tự nhiên',
  },
  {
    gsm: 195,
    label: '195 GSM Dệt Trơn Cơ Bản',
    structure: 'plain',
    subtitle: 'Cân bằng giữa độ rủ và đứng phom',
    description:
      'Kiểu dệt trơn 1-1 đặc trưng của Calm Linen. Kết cấu sợi đan khít giúp hạn chế độ xuyên thấu nhưng vẫn giữ trọn sự mát lành và càng mềm hơn qua mỗi lần giặt.',
    fiberLength: 'Sợi lanh dài 98 cm',
    breathability: 'Điều hòa nhiệt cân bằng',
    drapeProfile: 'Đứng phom nhưng mềm mại',
    seasonality: 'Phù hợp mọi mùa trong năm',
    washingNote: 'Giặt nước lạnh với xà phòng dịu nhẹ; tránh ánh nắng gắt trực tiếp',
  },
  {
    gsm: 245,
    label: '245 GSM Twill Dày Dặn',
    structure: 'twill',
    subtitle: 'Dệt chéo chuyên biệt cho đồ may đo',
    description:
      'Kiểu dệt chéo 2/2 mật độ cao mang lại độ đầm tay và khả năng giữ nếp ly quần, ve áo blazer sắc nét mà không cần lớp dựng keo tổng hợp.',
    fiberLength: 'Sợi lanh thu hoạch đầu mùa 104 cm',
    breathability: 'Thoáng mát có cấu trúc',
    drapeProfile: 'Đầm tay, chuẩn phom may đo',
    seasonality: 'Trang phục công sở & sự kiện',
    washingNote: 'Giặt tay nước lạnh hoặc giặt hấp; ủi hơi nước mức nhiệt linen',
  },
];

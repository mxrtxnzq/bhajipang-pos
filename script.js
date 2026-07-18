/* =========================================================================
   Bhajipang — Paperless Digital Menu & Ordering System
   Customer-side application logic (Phase 1 of v2 rebuild)
   Admin Dashboard (PIN-gated CRUD, table management) ships in the next
   phase — this file only wires up the PIN gate as a stub so the entry
   point is ready to be filled in.
   ========================================================================= */

/* =========================================================================
   UI STRING TRANSLATIONS
   ========================================================================= */
const UI = {
  th: {
    chooseLang: 'กรุณาเลือกภาษา',
    tableQ: 'หมายเลขโต๊ะของคุณคือเบอร์อะไร?',
    tablePlaceholder: 'หมายเลขโต๊ะ',
    tableConfirm: 'ยืนยันและเริ่มสั่งอาหาร',
    changeLang: 'เปลี่ยนภาษา',
    tableLabel: 'โต๊ะ',
    subtag: 'เมนูดิจิทัลไร้กระดาษ · สั่งได้จากมือถือของคุณ',
    staff: 'สำหรับพนักงาน',
    viewCart: 'ดูตะกร้า',
    items: 'รายการ',
    cartTitle: 'ตะกร้าของคุณ',
    subtotal: 'ยอดรวม',
    total: 'รวมทั้งหมด',
    placeOrder: 'สั่งอาหาร',
    addMore: 'สั่งเมนูเพิ่ม',
    confirmQ: (n) => `ยืนยันส่งรายการอาหารสำหรับโต๊ะ <b>${n}</b> ใช่หรือไม่?`,
    confirmSend: 'ยืนยัน ส่งออเดอร์',
    cancel: 'ยกเลิก',
    reviewTitle: 'โต๊ะของคุณถูกเคลียร์แล้ว',
    reviewSub: 'ให้คะแนนมื้ออาหารวันนี้กับเราหน่อยนะคะ',
    reviewPlaceholder: 'บอกเราหน่อยว่ามื้อนี้เป็นอย่างไรบ้าง (ไม่บังคับ)',
    submitReview: 'ส่งรีวิว',
    skipReview: 'ข้ามไปก่อน',
    thankTitle: 'ขอบคุณที่มาทาน Bhajipang',
    thankSub: 'หวังว่าคุณจะประทับใจ<br>แล้วพบกันใหม่ในมื้อถัดไปนะคะ',
    restart: 'เริ่มออเดอร์ใหม่',
    addToCart: 'เพิ่มลงตะกร้า',
    note: 'หมายเหตุ',
    notePlaceholder: 'เช่น ไม่เผ็ด, ไม่ผัก',
    qty: 'จำนวน',
    chooseMeat: 'เลือกเนื้อสัตว์',
    chooseEgg: 'ไข่ / ท็อปปิ้ง',
    chooseSweet: 'ระดับความหวาน',
    chooseBread: 'เลือกชนิดขนมปัง',
    tagMeat: 'เลือกเนื้อสัตว์ได้',
    tagEgg: 'เลือกไข่ได้',
    tagSweet: 'เลือกความหวานได้',
    tagBread: 'เลือกชนิดขนมปังได้',
    outOfStock: 'สินค้าหมด',
    emptyCart: 'ยังไม่มีรายการในตะกร้า',
    noActiveOrders: 'ยังไม่มีออเดอร์ที่ส่งไป',
    preparing: 'กำลังจัดเตรียม',
    orderNum: (n) => `ออเดอร์ที่ ${n}`,
    sentAt: (t) => `ส่งเมื่อ ${t}`,
    orderTotal: 'รวม',
    toastAdded: (name) => `เพิ่ม "${name}" ลงตะกร้าแล้ว`,
    toastSent: 'ส่งออเดอร์ไปยังครัวแล้ว',
    toastReview: 'ขอบคุณสำหรับรีวิวค่ะ',
    pinTitle: 'สำหรับพนักงาน',
    pinSub: 'กรุณากรอกรหัส PIN 4 หลักเพื่อเข้าสู่ระบบ',
    pinError: 'รหัส PIN ไม่ถูกต้อง กรุณาลองใหม่',
    adminStubTitle: 'Admin Dashboard',
    adminStubSub: 'รหัสผ่านถูกต้อง ระบบ Admin Dashboard แบบเต็ม (จัดการโต๊ะ, CRUD เมนู, สต๊อกและการซ่อนเมนู) จะถูกพัฒนาต่อในเฟสถัดไป',
    adminStubBack: 'กลับหน้าลูกค้า',
  },
  en: {
    chooseLang: 'Please choose your language',
    tableQ: 'What is your table number?',
    tablePlaceholder: 'Table number',
    tableConfirm: 'Confirm and start ordering',
    changeLang: 'Change language',
    tableLabel: 'Table',
    subtag: 'Paperless digital menu · order from your phone',
    staff: 'Staff',
    viewCart: 'View cart',
    items: 'items',
    cartTitle: 'Your cart',
    subtotal: 'Subtotal',
    total: 'Total',
    placeOrder: 'Place order',
    addMore: 'Add more items',
    confirmQ: (n) => `Confirm sending this order for table <b>${n}</b>?`,
    confirmSend: 'Confirm and send order',
    cancel: 'Cancel',
    reviewTitle: 'Your table has been cleared',
    reviewSub: 'Please rate your meal with us today',
    reviewPlaceholder: 'Tell us how your meal was (optional)',
    submitReview: 'Submit review',
    skipReview: 'Skip for now',
    thankTitle: 'Thank you for dining at Bhajipang',
    thankSub: 'We hope you enjoyed your meal.<br>See you again next time.',
    restart: 'Start a new order',
    addToCart: 'Add to cart',
    note: 'Note',
    notePlaceholder: 'e.g. not spicy, no vegetables',
    qty: 'Quantity',
    chooseMeat: 'Choose meat',
    chooseEgg: 'Egg / topping',
    chooseSweet: 'Sweetness level',
    chooseBread: 'Choose bread type',
    tagMeat: 'Meat choice',
    tagEgg: 'Egg choice',
    tagSweet: 'Sweetness choice',
    tagBread: 'Bread type choice',
    outOfStock: 'Out of stock',
    emptyCart: 'Your cart is empty',
    noActiveOrders: 'No orders sent yet',
    preparing: 'Preparing',
    orderNum: (n) => `Order ${n}`,
    sentAt: (t) => `Sent at ${t}`,
    orderTotal: 'Total',
    toastAdded: (name) => `Added "${name}" to cart`,
    toastSent: 'Your order has been sent to the kitchen',
    toastReview: 'Thank you for your review',
    pinTitle: 'Staff Access',
    pinSub: 'Enter the 4-digit admin PIN to continue',
    pinError: 'Incorrect PIN, please try again',
    adminStubTitle: 'Admin Dashboard',
    adminStubSub: 'PIN accepted. The full Admin Dashboard (table management, menu CRUD, stock & visibility controls) will be wired up in the next phase.',
    adminStubBack: 'Back to customer view',
  },
  zh: {
    chooseLang: '请选择语言',
    tableQ: '请问您的桌号是多少？',
    tablePlaceholder: '桌号',
    tableConfirm: '确认并开始点餐',
    changeLang: '更改语言',
    tableLabel: '桌号',
    subtag: '无纸化数字菜单 · 用手机即可点餐',
    staff: '员工入口',
    viewCart: '查看购物车',
    items: '项',
    cartTitle: '您的购物车',
    subtotal: '小计',
    total: '总计',
    placeOrder: '下单',
    addMore: '继续点餐',
    confirmQ: (n) => `确认为 <b>${n}</b> 号桌发送此订单吗？`,
    confirmSend: '确认发送订单',
    cancel: '取消',
    reviewTitle: '您的桌台已结账清空',
    reviewSub: '请为今天的用餐体验评分',
    reviewPlaceholder: '告诉我们您的用餐感受（选填）',
    submitReview: '提交评价',
    skipReview: '暂时跳过',
    thankTitle: '感谢您光临 Bhajipang',
    thankSub: '希望您用餐愉快<br>期待您下次光临',
    restart: '开始新的点餐',
    addToCart: '加入购物车',
    note: '备注',
    notePlaceholder: '例如：不辣、不要蔬菜',
    qty: '数量',
    chooseMeat: '选择肉类',
    chooseEgg: '选择蛋类 / 配料',
    chooseSweet: '选择甜度',
    chooseBread: '选择面包类型',
    tagMeat: '可选肉类',
    tagEgg: '可选蛋类',
    tagSweet: '可选甜度',
    tagBread: '可选面包类型',
    outOfStock: '已售罄',
    emptyCart: '购物车还是空的',
    noActiveOrders: '还没有已送出的订单',
    preparing: '备餐中',
    orderNum: (n) => `订单 ${n}`,
    sentAt: (t) => `发送于 ${t}`,
    orderTotal: '合计',
    toastAdded: (name) => `已将「${name}」加入购物车`,
    toastSent: '订单已送达厨房',
    toastReview: '感谢您的评价',
    pinTitle: '员工登录',
    pinSub: '请输入4位管理员密码',
    pinError: '密码错误，请重试',
    adminStubTitle: '管理后台',
    adminStubSub: '密码正确。完整的管理后台（桌台管理、菜单增删改查、库存与显示控制）将在下一阶段开发完成。',
    adminStubBack: '返回顾客界面',
  },
};

/* =========================================================================
   OPTION DICTIONARIES (meat / egg / sweetness)
   ========================================================================= */
const MEAT_OPTIONS = [
  {id:'pork',    th:'หมู',        en:'Pork',        zh:'猪肉',   extra:0},
  {id:'chicken', th:'ไก่',        en:'Chicken',     zh:'鸡肉',   extra:0},
  {id:'shrimp',  th:'กุ้ง',       en:'Shrimp',      zh:'虾',     extra:15},
  {id:'squid',   th:'หมึก',       en:'Squid',       zh:'鱿鱼',   extra:15},
  {id:'seafood', th:'ทะเล',       en:'Seafood',     zh:'海鲜',   extra:25},
  {id:'mixed',   th:'รวมมิตร',    en:'Mixed',       zh:'什锦',   extra:30},
  {id:'seabass', th:'ปลากะพง',    en:'Sea Bass',    zh:'鲈鱼',   extra:35},
];
const EGG_OPTIONS = [
  {id:'none',     th:'ไม่รับ',      en:'No egg',        zh:'不要蛋',   extra:0},
  {id:'fried',    th:'ไข่ดาว',      en:'Fried egg',     zh:'荷包蛋',   extra:10},
  {id:'omelette', th:'ไข่เจียว',    en:'Omelette',      zh:'煎蛋卷',   extra:10},
];
const SWEET_OPTIONS = [
  {id:'extra',  th:'เพิ่มหวาน',   en:'Extra sweet',  zh:'加甜'},
  {id:'normal', th:'หวานปกติ',    en:'Normal sweet',  zh:'正常甜'},
  {id:'less',   th:'หวานน้อย',    en:'Less sweet',    zh:'少甜'},
  {id:'none',   th:'ไม่หวาน',     en:'No sugar',      zh:'不加糖'},
];
const BREAD_TYPE_OPTIONS = [
  {id:'bun',   th:'ปังบัน',   en:'Bun bread',   zh:'圆面包'},
  {id:'slice', th:'ปังแผ่น',  en:'Sliced toast', zh:'吐司片'},
];

const ICONS = {
  hotmilk: '<svg viewBox="0 0 24 24"><path d="M7 3h10l-1 4H8L7 3z"/><path d="M6 7h12l-1.3 12.2A2 2 0 0 1 14.7 21H9.3a2 2 0 0 1-2-1.8L6 7z"/><path d="M9 11c1-1 2-1 3 0s2 1 3 0" stroke-linecap="round"/></svg>',
  icedmilk: '<svg viewBox="0 0 24 24"><path d="M6 3h12l-1.4 15.2A2 2 0 0 1 14.6 20H9.4a2 2 0 0 1-2-1.8L6 3z"/><path d="M5 7h14"/><line x1="9" y1="10" x2="9" y2="16"/><line x1="15" y1="10" x2="15" y2="16"/></svg>',
  refresh: '<svg viewBox="0 0 24 24"><path d="M6 3h12l-1.4 15.2A2 2 0 0 1 14.6 20H9.4a2 2 0 0 1-2-1.8L6 3z"/><path d="M5 7h14"/><line x1="12" y1="10" x2="12" y2="16"/></svg>',
  special: '<svg viewBox="0 0 24 24"><rect x="6" y="8" width="12" height="11" rx="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  snack: '<svg viewBox="0 0 24 24"><path d="M4 10c0-3 3.5-6 8-6s8 3 8 6-3.5 9-8 9-8-6-8-9z"/><circle cx="9" cy="10" r=".6" fill="currentColor" stroke="none"/><circle cx="15" cy="9" r=".6" fill="currentColor" stroke="none"/><circle cx="12" cy="13" r=".6" fill="currentColor" stroke="none"/></svg>',
  bread: '<svg viewBox="0 0 24 24"><path d="M4 14c0-5 3.5-9 8-9s8 4 8 9-3.5 5-8 5-8 0-8-5z"/><path d="M9 11c.7-1 1.3-1 2 0M14 11c.7-1 1.3-1 2 0" /></svg>',
  breadset: '<svg viewBox="0 0 24 24"><rect x="3" y="9" width="8" height="8" rx="1.5"/><rect x="13" y="7" width="8" height="10" rx="1.5"/></svg>',
  toast: '<svg viewBox="0 0 24 24"><path d="M4 20V10c0-4 3.6-7 8-7s8 3 8 7v10"/><line x1="4" y1="20" x2="20" y2="20"/></svg>',
  rice: '<svg viewBox="0 0 24 24"><path d="M4 12c0-1 .5-1.5 1.2-1.7C6 8 8.7 6 12 6s6 2 6.8 4.3c.7.2 1.2.7 1.2 1.7 0 3.5-3.6 7-8 7s-8-3.5-8-7z"/><path d="M8 6.5c.5-1.6 2-2.5 4-2.5"/></svg>',
  noodle: '<svg viewBox="0 0 24 24"><path d="M4 9c2 2 2-2 4 0s2-2 4 0 2-2 4 0 2-2 4 0"/><path d="M5 14h14l-1.5 6h-11L5 14z"/></svg>',
};

/* =========================================================================
   MOCK MENU DATABASE
   Schema per category: key, icon, hasMeat, hasEgg, hasSweet, hasBreadType
   Schema per item: id, th, en, zh, price  (bread items use breadPrices instead)
   Strict category separation: rice and noodles are never mixed; hot and
   cold drinks live in separate categories; tabs scroll horizontally.
   ========================================================================= */
const CATEGORIES = [
  { key:'hotmilk', icon:'hotmilk', th:'นมสดร้อน', en:'Hot Fresh Milk', zh:'热鲜奶',
    hasMeat:false, hasEgg:false, hasSweet:true, hasBreadType:false,
    items:[
      {id:'hm1', price:35, th:'นมสดร้อน', en:'Hot Fresh Milk', zh:'热鲜奶'},
      {id:'hm2', price:40, th:'นมสดฮอคไกโดร้อน', en:'Hot Hokkaido Milk', zh:'热北海道牛奶'},
      {id:'hm3', price:45, th:'นมสดโกโก้ร้อน', en:'Hot Cocoa Milk', zh:'热可可牛奶'},
      {id:'hm4', price:40, th:'นมสดเนสกาแฟร้อน', en:'Hot Nescafe Milk', zh:'热雀巢咖啡牛奶'},
      {id:'hm5', price:40, th:'นมสดไมโลร้อน', en:'Hot Milo Milk', zh:'热美禄牛奶'},
      {id:'hm6', price:40, th:'นมสดไวท์มอลต์ร้อน', en:'Hot White Malt Milk', zh:'热白麦芽牛奶'},
      {id:'hm7', price:45, th:'ชานมสดร้อน', en:'Hot Milk Tea', zh:'热奶茶'},
      {id:'hm8', price:45, th:'ชาเขียวนมสดร้อน', en:'Hot Green Milk Tea', zh:'热绿茶奶茶'},
      {id:'hm9', price:45, th:'ชาอินเดีย', en:'Hot Indian Tea (Chai)', zh:'印度奶茶（热）'},
    ]},
  { key:'icedmilk', icon:'icedmilk', th:'นมนัวเย็น', en:'Iced Fresh Milk', zh:'冰鲜奶',
    hasMeat:false, hasEgg:false, hasSweet:true, hasBreadType:false,
    items:[
      {id:'im1', price:45, th:'นมนัว (นมสดเย็น)', en:'Iced Fresh Milk', zh:'冰鲜奶'},
      {id:'im2', price:60, th:'นมนัวคุกกี้แอนด์ครีม', en:'Cookies & Cream Milk', zh:'曲奇奶油牛奶'},
      {id:'im3', price:50, th:'นมนัวฮอคไกโด', en:'Hokkaido Milk', zh:'北海道牛奶'},
      {id:'im4', price:50, th:'นมนัวน้ำผึ้ง', en:'Honey Milk', zh:'蜂蜜牛奶'},
      {id:'im5', price:55, th:'นมนัวโกโก้', en:'Cocoa Milk', zh:'可可牛奶'},
      {id:'im6', price:65, th:'นมนัวโกโก้คาราเมล', en:'Cocoa Caramel Milk', zh:'可可焦糖牛奶'},
      {id:'im7', price:70, th:'นมนัวโกโก้สตรอเบอรี่', en:'Cocoa Strawberry Milk', zh:'可可草莓牛奶'},
      {id:'im8', price:50, th:'นมนัวไมโล', en:'Milo Milk', zh:'美禄牛奶'},
      {id:'im9', price:50, th:'นมนัวชาไทย', en:'Thai Tea Milk', zh:'泰式奶茶牛奶'},
      {id:'im10', price:55, th:'นมนัวชาเขียว', en:'Green Tea Milk', zh:'绿茶牛奶'},
      {id:'im11', price:70, th:'นมนัวโอวัลตินชาไทยครันซี่', en:'Ovaltine Thai Tea Crunch Milk', zh:'阿华田泰茶脆脆牛奶'},
      {id:'im12', price:70, th:'นมนัวชาไทยไวท์มอลต์ภูเขาไฟ', en:'Thai Tea White Malt Volcano Milk', zh:'泰茶白麦芽火山牛奶'},
      {id:'im13', price:50, th:'นมนัวชมพู', en:'Pink Milk', zh:'粉色牛奶'},
      {id:'im14', price:50, th:'นมนัวเขียว', en:'Green Milk', zh:'绿色牛奶'},
      {id:'im15', price:60, th:'นมนัวสตรอเบอรี่โฮมเมด', en:'Homemade Strawberry Milk', zh:'自制草莓牛奶'},
      {id:'im16', price:50, th:'นมนัวเนสกาแฟ', en:'Nescafe Milk', zh:'雀巢咖啡牛奶'},
      {id:'im17', price:50, th:'นมนัวคาราเมล', en:'Caramel Milk', zh:'焦糖牛奶'},
      {id:'im18', price:50, th:'นมนัวไวท์มอลท์', en:'White Malt Milk', zh:'白麦芽牛奶'},
      {id:'im19', price:55, th:'ชาบาจีปังสูตรเข้มข้น', en:'Bhajipang Signature Strong Tea', zh:'巴吉胖浓郁特调茶'},
      {id:'im20', price:50, th:'ชาอินเดียเย็น', en:'Iced Indian Tea (Chai)', zh:'冰印度奶茶'},
    ]},
  { key:'refresh', icon:'refresh', th:'เมนูสดชื่น', en:'Refreshments', zh:'清爽饮品',
    hasMeat:false, hasEgg:false, hasSweet:true, hasBreadType:false,
    items:[
      {id:'r1', price:10, th:'น้ำเปล่า (ขวด)', en:'Bottled Water', zh:'瓶装水', noSweet:true},
      {id:'r2', price:55, th:'ฮับนี่เลม่อนโซดา', en:'Honey Lemon Soda', zh:'蜂蜜柠檬苏打'},
      {id:'r3', price:45, th:'ชามะนาว', en:'Lemon Tea', zh:'柠檬茶'},
      {id:'r4', price:45, th:'ชาเงาะ', en:'Rambutan Tea', zh:'红毛丹茶'},
      {id:'r5', price:50, th:'ชาเขียวเงาะ', en:'Green Tea Rambutan', zh:'绿茶红毛丹'},
      {id:'r6', price:40, th:'ชามะลิ', en:'Jasmine Tea', zh:'茉莉花茶'},
      {id:'r7', price:40, th:'แดงโซดา', en:'Red Soda', zh:'红色苏打水'},
      {id:'r8', price:40, th:'เขียวโซดา', en:'Green Soda', zh:'绿色苏打水'},
      {id:'r9', price:40, th:'พันช์โซดา', en:'Punch Soda', zh:'宾治苏打水'},
      {id:'r10', price:50, th:'ลิ้นจี่โซดา', en:'Lychee Soda', zh:'荔枝苏打水'},
      {id:'r11', price:50, th:'เขียวมะนาวโซดา', en:'Green Lime Soda', zh:'绿柠檬苏打水'},
      {id:'r12', price:50, th:'แดงมะนาวโซดา', en:'Red Lime Soda', zh:'红柠檬苏打水'},
    ]},
  { key:'special', icon:'special', th:'เมนูพิเศษ', en:'Special Menu', zh:'特色甜品',
    hasMeat:false, hasEgg:false, hasSweet:false, hasBreadType:false,
    items:[
      {id:'sp1', price:50, th:'เฉาก๊วยนมนัว (นมสด)', en:'Grass Jelly with Fresh Milk', zh:'鲜奶仙草冻'},
      {id:'sp2', price:65, th:'เฉาก๊วยนมนัวไวท์มอลต์', en:'Grass Jelly White Malt Milk', zh:'白麦芽牛奶仙草冻'},
      {id:'sp3', price:65, th:'เฉาก๊วยนมนัวชาไทย', en:'Grass Jelly Thai Tea Milk', zh:'泰式奶茶仙草冻'},
      {id:'sp4', price:65, th:'เฉาก๊วยนมนัวฮอกไกโด', en:'Grass Jelly Hokkaido Milk', zh:'北海道牛奶仙草冻'},
      {id:'sp5', price:70, th:'นมนัวลอดช่องน้ำตาลโตนด', en:'Fresh Milk with Lodchong & Palm Sugar', zh:'椰糖米线牛奶'},
    ]},
  { key:'snack', icon:'snack', th:'ทานเล่น', en:'Snacks', zh:'小吃',
    hasMeat:false, hasEgg:false, hasSweet:false, hasBreadType:false,
    items:[
      {id:'sn1', price:89, th:'เต้าหู้ทอดคลองแงะ', en:'Khlong Ngae Fried Tofu', zh:'克隆额炸豆腐'},
      {id:'sn2', price:79, th:'ปอเปี๊ยะแฮมไก่ชีส', en:'Ham Chicken Cheese Spring Rolls', zh:'火腿鸡肉芝士春卷'},
      {id:'sn3', price:59, th:'เฟรนช์ฟราย', en:'French Fries', zh:'薯条'},
      {id:'sn4', price:79, th:'ยำวุ้นเส้น (ไก่/ทะเล/รวมมิตร)', en:'Spicy Glass Noodle Salad (Chicken/Seafood/Mixed)', zh:'凉拌粉丝沙拉（鸡肉/海鲜/什锦）'},
      {id:'sn5', price:79, th:'ยำมาม่า (ไก่/ทะเล/รวมมิตร)', en:'Spicy Instant Noodle Salad (Chicken/Seafood/Mixed)', zh:'凉拌泡面沙拉（鸡肉/海鲜/什锦）'},
      {id:'sn6', price:95, th:'ยำเอ็นไก่ทอด', en:'Spicy Fried Chicken Tendon Salad', zh:'凉拌炸鸡筋沙拉'},
      {id:'sn7', price:95, th:'ยำไก่กรอบ', en:'Spicy Crispy Chicken Salad', zh:'凉拌脆鸡沙拉'},
      {id:'sn8', price:85, th:'เอ็นไก่ทอด', en:'Fried Chicken Tendon', zh:'炸鸡筋'},
      {id:'sn9', price:79, th:'ไก่กรอบครีมมะนาว', en:'Crispy Chicken with Lemon Cream', zh:'柠檬奶油脆鸡'},
      {id:'sn10', price:69, th:'ไก่ป๊อบ', en:'Chicken Popcorn', zh:'爆米鸡'},
      {id:'sn11', price:79, th:'นักเก็ตไก่', en:'Chicken Nuggets', zh:'鸡块'},
      {id:'sn12', price:49, th:'คางกุ้งทอด', en:'Fried Shrimp Head', zh:'炸虾头'},
      {id:'sn13', price:49, th:'ไส้กรอกแดงทอด', en:'Fried Red Sausage', zh:'炸红肠'},
    ]},
  { key:'bread', icon:'bread', th:'ขนมปัง', en:'Bread', zh:'面包',
    hasMeat:false, hasEgg:false, hasSweet:false, hasBreadType:true,
    items:[
      {id:'br1', th:'สังขยาใบเตย', en:'Pandan Custard', zh:'香兰蛋奶酱'},
      {id:'br2', th:'สังขยาน้ำตาลมะพร้าว', en:'Coconut Sugar Custard', zh:'椰糖蛋奶酱'},
      {id:'br3', th:'ครีมไข่เค็มลาวา', en:'Salted Egg Lava Cream', zh:'咸蛋黄流沙酱', fixedPrice:55},
      {id:'br4', th:'ครีมนมสด', en:'Fresh Milk Cream', zh:'鲜奶油'},
      {id:'br5', th:'ครีมช็อกโกแลตลาวา', en:'Chocolate Lava Cream', zh:'巧克力流沙酱'},
      {id:'br6', th:'ครีมโอวัลตินครันซี', en:'Ovaltine Crunch Cream', zh:'阿华田脆脆酱'},
      {id:'br7', th:'ครีมชาไทย', en:'Thai Tea Cream', zh:'泰式奶茶酱'},
      {id:'br8', th:'แยมสตรอเบอรี่โฮมเมด', en:'Homemade Strawberry Jam', zh:'自制草莓果酱'},
      {id:'br9', th:'เนยนมน้ำตาล', en:'Butter Milk Sugar', zh:'奶油炼乳糖'},
      {id:'br10', th:'เนยน้ำตาล', en:'Butter Sugar', zh:'黄油糖'},
      {id:'br11', th:'เนยนมไมโล', en:'Milo Butter Cream', zh:'美禄奶油'},
      {id:'br12', th:'เนยนม', en:'Milk Butter', zh:'奶油'},
      {id:'br13', th:'คุกกี้แอนด์ครีม', en:'Cookies & Cream', zh:'曲奇奶油'},
    ]},
  { key:'breadset', icon:'breadset', th:'ขนมปังชุด', en:'Bread Sets', zh:'面包套餐',
    hasMeat:false, hasEgg:false, hasSweet:false, hasBreadType:false,
    items:[
      {id:'bs1', price:55, th:'ชุดขนมปังสังขยาไข่โบราณ', en:'Traditional Egg Custard Bread Set', zh:'传统蛋奶酱面包套餐'},
      {id:'bs2', price:55, th:'ชุดขนมปังอบไอน้ำ (สังขยาใบเตย)', en:'Steamed Bread Set (Pandan Custard)', zh:'蒸面包套餐（香兰蛋奶酱）'},
      {id:'bs3', price:65, th:'ชุดขนมปังอบไอน้ำ (ครีมไข่เค็ม/สังขยาไข่)', en:'Steamed Bread Set (Salted Egg Cream/Egg Custard)', zh:'蒸面包套餐（咸蛋奶油/蛋奶酱）'},
      {id:'bs4', price:89, th:'ปังบันบาจีปัง 3 ซอส (ใบเตย/ไข่เค็ม/น้ำตาลมะพร้าว)', en:'Bhajipang Bun, 3 Sauces (Pandan/Salted Egg/Coconut Sugar)', zh:'巴吉胖三味面包（香兰/咸蛋/椰糖）'},
      {id:'bs5', price:25, th:'ขนมปังบันปิ้งเปล่า', en:'Plain Grilled Bun', zh:'原味烤圆面包'},
      {id:'bs6', price:25, th:'ขนมปังแผ่นปิ้งเปล่า', en:'Plain Grilled Toast', zh:'原味烤吐司'},
    ]},
  { key:'ministoast', icon:'toast', th:'มินิโทสต์', en:'Mini Toast', zh:'迷你吐司',
    hasMeat:false, hasEgg:false, hasSweet:false, hasBreadType:false,
    items:[
      {id:'mt1', price:129, th:'ฮอคไกโดสตรอเบอรี่โทสต์', en:'Hokkaido Strawberry Toast', zh:'北海道草莓吐司'},
      {id:'mt2', price:129, th:'ช็อกโกแลตครันซี่โทสต์', en:'Chocolate Crunch Toast', zh:'巧克力脆脆吐司'},
      {id:'mt3', price:129, th:'กะทิสังขยาใบเตยโทสต์', en:'Coconut Pandan Custard Toast', zh:'椰浆香兰蛋奶酱吐司'},
      {id:'mt4', price:129, th:'คุกกี้แอนด์ครีมโทสต์', en:'Cookies & Cream Toast', zh:'曲奇奶油吐司'},
    ]},
  { key:'rice', icon:'rice', th:'อาหารข้าว', en:'Rice Dishes', zh:'米饭料理',
    hasMeat:true, hasEgg:true, hasSweet:false, hasBreadType:false,
    items:[
      {id:'rc1', price:79, th:'ข้าวผัดอเมริกัน', en:'American Fried Rice', zh:'美式炒饭'},
      {id:'rc2', price:60, th:'ข้าวราดไก่กรอบครีมมะนาว', en:'Rice with Crispy Chicken & Lemon Cream', zh:'柠檬奶油脆鸡盖饭'},
      {id:'rc3', price:60, th:'ข้าวราดไก่กรอบเทอริยากิ', en:'Rice with Crispy Chicken Teriyaki', zh:'照烧脆鸡盖饭'},
      {id:'rc4', price:65, th:'ข้าวไก่ทอด', en:'Rice with Fried Chicken', zh:'炸鸡饭'},
      {id:'rc5', price:75, th:'ข้าวคะน้าไก่ทอด', en:'Rice with Kale & Fried Chicken', zh:'芥兰炸鸡饭'},
      {id:'rc6', price:45, th:'ข้าวไข่เจียว', en:'Rice with Omelette', zh:'煎蛋饭'},
      {id:'rc7', price:55, th:'ข้าวไข่เจียวไก่สับ', en:'Rice with Minced Chicken Omelette', zh:'鸡肉煎蛋饭'},
      {id:'rc8', price:65, th:'ข้าวไข่เจียวกุ้งสับ', en:'Rice with Minced Shrimp Omelette', zh:'虾仁煎蛋饭'},
      {id:'rc9', price:85, th:'ข้าวไข่ขันกุ้ง+ไข่กุ้ง', en:'Rice with Shrimp Egg Bowl', zh:'虾籽蛋碗饭'},
      {id:'rc10', price:70, th:'ข้าวราดเครื่องแกงไก่', en:'Rice with Chicken Curry Paste', zh:'咖喱鸡盖饭'},
      {id:'rc11', price:80, th:'ข้าวราดเครื่องแกงทะเล', en:'Rice with Seafood Curry Paste', zh:'咖喱海鲜盖饭'},
      {id:'rc12', price:70, th:'ข้าวราดกะเพราไก่', en:'Rice with Chicken Basil (Kaprao)', zh:'打抛鸡饭'},
      {id:'rc13', price:80, th:'ข้าวราดกะเพราทะเล', en:'Rice with Seafood Basil (Kaprao)', zh:'打抛海鲜饭'},
      {id:'rc14', price:75, th:'ข้าวราดผัดต้มยำแห้งไก่', en:'Rice with Dry Tomyum Chicken', zh:'干冬阴鸡饭'},
      {id:'rc15', price:85, th:'ข้าวราดผัดต้มยำแห้งทะเล', en:'Rice with Dry Tomyum Seafood', zh:'干冬阴海鲜饭'},
      {id:'rc16', price:70, th:'ข้าวผัดรสแซ่บไก่', en:'Spicy Fried Rice with Chicken', zh:'香辣鸡炒饭'},
      {id:'rc17', price:80, th:'ข้าวผัดรสแซ่บทะเล', en:'Spicy Fried Rice with Seafood', zh:'香辣海鲜炒饭'},
      {id:'rc18', price:60, th:'ข้าวไก่ผัดกระเทียมพริกไทย', en:'Rice with Garlic Pepper Chicken', zh:'蒜椒鸡饭'},
    ]},
  { key:'noodle', icon:'noodle', th:'เส้น', en:'Noodles', zh:'面食',
    hasMeat:true, hasEgg:true, hasSweet:false, hasBreadType:false,
    items:[
      {id:'nd1', price:60, th:'มาม่าผัดไก่', en:'Stir-fried Instant Noodles with Chicken', zh:'鸡肉炒泡面'},
      {id:'nd2', price:70, th:'มาม่าผัดทะเล', en:'Stir-fried Instant Noodles with Seafood', zh:'海鲜炒泡面'},
      {id:'nd3', price:60, th:'มาม่าผัดกะเพราไก่', en:'Stir-fried Instant Noodles, Basil Chicken', zh:'打抛鸡炒泡面'},
      {id:'nd4', price:70, th:'มาม่าผัดกะเพราทะเล', en:'Stir-fried Instant Noodles, Basil Seafood', zh:'打抛海鲜炒泡面'},
      {id:'nd5', price:85, th:'มาม่าผัดกุ้ง+ไข่กุ้ง', en:'Stir-fried Instant Noodles, Shrimp & Shrimp Egg', zh:'虾仁虾籽炒泡面'},
      {id:'nd6', price:65, th:'มาม่าผัดหม่าล่าไก่', en:'Mala Stir-fried Instant Noodles, Chicken', zh:'麻辣鸡炒泡面'},
      {id:'nd7', price:75, th:'มาม่าผัดหม่าล่าทะเล', en:'Mala Stir-fried Instant Noodles, Seafood', zh:'麻辣海鲜炒泡面'},
      {id:'nd8', price:60, th:'วุ้นเส้นผัดกะเพราไก่', en:'Stir-fried Glass Noodles, Basil Chicken', zh:'打抛鸡炒粉丝'},
      {id:'nd9', price:70, th:'วุ้นเส้นผัดกะเพราทะเล', en:'Stir-fried Glass Noodles, Basil Seafood', zh:'打抛海鲜炒粉丝'},
    ]},
];

const ADMIN_PIN = '6944';
const $ = (id) => document.getElementById(id);
const money = (n) => '฿' + n.toLocaleString('en-US');

/* =========================================================================
   STATE
   ========================================================================= */
let state = {
  lang: null,
  tableNumber: null,
  view: 'grid',            // 'grid' | 'list'
  cart: [],
  activeOrders: [],
  screen: 'menu',           // 'menu' | 'active' | 'thankyou'
  activeTab: CATEGORIES[0].key,
  pendingItem: null,
  pendingCategory: null,
  pendingSelection: {meat:null, egg:null, sweet:null, bread:null, qty:1},
  pendingRating: 0,
  pinBuffer: '',
};

function t(key, ...args){
  const dict = UI[state.lang] || UI.en;
  const val = dict[key];
  return typeof val === 'function' ? val(...args) : val;
}
function tf(item){
  // localized name for a menu item, fallback chain lang -> en -> th
  return item[state.lang] || item.en || item.th;
}
function tc(cat){
  return cat[state.lang] || cat.en || cat.th;
}
function to(opt){
  return opt[state.lang] || opt.en || opt.th;
}

/* =========================================================================
   INIT
   ========================================================================= */
function init(){
  bindEntryEvents();
  bindOptionModalEvents();
  bindCartEvents();
  bindPinEvents();
  bindStaticOverlayClose();

  const params = new URLSearchParams(window.location.search);
  const tParam = params.get('table');
  if(tParam && /^\d+$/.test(tParam)){
    $('tableInput').value = tParam;
  }
}

/* =========================================================================
   ENTRY SCREEN: language select -> table number
   ========================================================================= */
function bindEntryEvents(){
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      document.body.setAttribute('data-lang', state.lang);
      $('langGrid').classList.add('hidden');
      $('entryStep1Label').classList.add('hidden');
      $('entryTableStep').classList.remove('hidden');
      applyStaticTranslations();
    });
  });

  $('langBackBtn').addEventListener('click', () => {
    $('entryTableStep').classList.add('hidden');
    $('langGrid').classList.remove('hidden');
    $('entryStep1Label').classList.remove('hidden');
  });

  $('tableConfirmBtn').addEventListener('click', () => {
    const val = $('tableInput').value.trim();
    if(!val){ $('tableInput').focus(); return; }
    state.tableNumber = val;
    $('entryModal').classList.remove('show');
    startCustomerApp();
  });
}

function applyStaticTranslations(){
  $('entryStep1Label').textContent = t('chooseLang');
  $('tableStepQ').textContent = t('tableQ');
  $('tableInput').placeholder = t('tablePlaceholder');
  $('tableConfirmBtn').textContent = t('tableConfirm');
  $('langBackBtn').textContent = t('changeLang');
  $('tableChipLabel').textContent = t('tableLabel');
  $('subtagText').textContent = t('subtag');
  $('staffLink').textContent = t('staff');
  $('viewCartLabel').textContent = t('viewCart');
  $('cartTitle').textContent = t('cartTitle');
  $('subtotalLabel').textContent = t('subtotal');
  $('totalLabel').textContent = t('total');
  $('checkoutBtn').textContent = t('placeOrder');
  $('cartCloseBtn').textContent = t('addMore');
  $('confirmSendBtn').textContent = t('confirmSend');
  $('confirmCancelBtn').textContent = t('cancel');
  $('reviewTitle').textContent = t('reviewTitle');
  $('reviewSub').textContent = t('reviewSub');
  $('reviewNote').placeholder = t('reviewPlaceholder');
  $('submitReviewBtn').textContent = t('submitReview');
  $('skipReviewBtn').textContent = t('skipReview');
  $('thankyouTitle').textContent = t('thankTitle');
  $('thankyouSub').innerHTML = t('thankSub');
  $('restartBtn').textContent = t('restart');
  $('optAddLabel').textContent = t('addToCart');
  $('noteLabel').textContent = t('note');
  $('noteBox').placeholder = t('notePlaceholder');
  $('qtyLabel').textContent = t('qty');
  $('meatGroupLabel').textContent = t('chooseMeat');
  $('eggGroupLabel').textContent = t('chooseEgg');
  $('sweetGroupLabel').textContent = t('chooseSweet');
  $('breadTypeLabel').textContent = t('chooseBread');
  $('optCancelBtn').textContent = t('cancel');
  document.documentElement.lang = state.lang;
}

function startCustomerApp(){
  applyStaticTranslations();
  $('mainHeader').classList.remove('hidden');
  $('menuControls').classList.remove('hidden');
  $('menuView').classList.remove('hidden');
  $('tableChipNum').textContent = state.tableNumber;
  renderTabs();
  renderMenu();
  bindViewToggle();
  updateCartBar();
}

/* =========================================================================
   TABS + VIEW TOGGLE
   ========================================================================= */
function renderTabs(){
  const wrap = $('tabs');
  wrap.innerHTML = CATEGORIES.map(cat => `
    <button class="tab-btn ${cat.key===state.activeTab?'active':''}" data-tab="${cat.key}">${tc(cat)}</button>
  `).join('');
  wrap.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      document.querySelector(`.section-title[data-anchor="${state.activeTab}"]`)?.scrollIntoView({behavior:'smooth', block:'start'});
      renderTabs();
    });
  });
}

function bindViewToggle(){
  $('gridViewBtn').addEventListener('click', () => setView('grid'));
  $('listViewBtn').addEventListener('click', () => setView('list'));
}
function setView(view){
  state.view = view;
  $('gridViewBtn').classList.toggle('active', view==='grid');
  $('listViewBtn').classList.toggle('active', view==='list');
  renderMenu();
}

/* =========================================================================
   MENU RENDER (grid / list)
   ========================================================================= */
function itemDisplayPrice(item, cat){
  if(cat.hasBreadType){
    if(item.fixedPrice) return item.fixedPrice;
    return BREAD_TYPE_OPTIONS[0] ? 40 : item.price; // "from" price = bun price (40 baht default)
  }
  return item.price;
}

function renderMenu(){
  const main = $('menuView');
  main.innerHTML = CATEGORIES.map(cat => `
    <div class="section-title" data-anchor="${cat.key}">${tc(cat)}</div>
    ${state.view === 'grid' ? renderGridSection(cat) : renderListSection(cat)}
  `).join('');

  main.querySelectorAll('[data-item]').forEach(node => {
    node.addEventListener('click', () => {
      if(node.classList.contains('unavailable')) return;
      openOptionModal(node.dataset.item, node.dataset.cat);
    });
  });
}

function renderListSection(cat){
  return cat.items.map(item => {
    const price = itemDisplayPrice(item, cat);
    const unavailable = item.outOfStock;
    return `
    <div class="item-card ${unavailable?'unavailable':''}" data-item="${item.id}" data-cat="${cat.key}">
      <div class="item-icon">${item.img ? `<img src="${item.img}" alt="">` : ICONS[cat.icon]}</div>
      <div class="item-info">
        <div class="item-name">${tf(item)}</div>
        <div class="item-tags">
          ${cat.hasMeat ? `<span class="item-tag">${t('tagMeat')}</span>` : ''}
          ${cat.hasEgg ? `<span class="item-tag">${t('tagEgg')}</span>` : ''}
          ${cat.hasSweet && !item.noSweet ? `<span class="item-tag">${t('tagSweet')}</span>` : ''}
          ${cat.hasBreadType ? `<span class="item-tag">${t('tagBread')}</span>` : ''}
          ${unavailable ? `<span class="stock-flag">${t('outOfStock')}</span>` : ''}
        </div>
        <div class="item-price">${cat.hasBreadType && !item.fixedPrice ? 'from ' : ''}${money(price)}</div>
      </div>
      ${unavailable ? '' : `<button class="add-btn" data-item="${item.id}" data-cat="${cat.key}">+</button>`}
    </div>`;
  }).join('');
}

function renderGridSection(cat){
  return `<div class="item-grid">
    ${cat.items.map(item => {
      const price = itemDisplayPrice(item, cat);
      const unavailable = item.outOfStock;
      return `
      <div class="item-grid-card ${unavailable?'unavailable':''}" data-item="${item.id}" data-cat="${cat.key}">
        <div class="item-grid-img">
          ${unavailable ? `<span class="stock-flag-grid">${t('outOfStock')}</span>` : ''}
          ${item.img ? `<img src="${item.img}" alt="">` : ICONS[cat.icon]}
        </div>
        <div class="item-grid-body">
          <div class="item-grid-name">${tf(item)}</div>
          <div class="item-grid-bottom">
            <span class="item-grid-price">${cat.hasBreadType && !item.fixedPrice ? 'from ' : ''}${money(price)}</span>
            ${unavailable ? '' : `<button class="add-btn-sm" data-item="${item.id}" data-cat="${cat.key}">+</button>`}
          </div>
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

function findItem(catKey, itemId){
  const cat = CATEGORIES.find(c => c.key === catKey);
  if(!cat) return null;
  const item = cat.items.find(i => i.id === itemId);
  if(!item) return null;
  return {item, cat};
}

/* =========================================================================
   OPTION MODAL
   ========================================================================= */
function openOptionModal(itemId, catKey){
  const found = findItem(catKey, itemId);
  if(!found) return;
  const {item, cat} = found;
  state.pendingItem = item;
  state.pendingCategory = cat;
  state.pendingSelection = {
    meat: cat.hasMeat ? MEAT_OPTIONS[0].id : null,
    egg: cat.hasEgg ? EGG_OPTIONS[0].id : null,
    sweet: (cat.hasSweet && !item.noSweet) ? SWEET_OPTIONS[1].id : null,
    bread: cat.hasBreadType ? BREAD_TYPE_OPTIONS[0].id : null,
    qty: 1,
  };

  $('optIcon').innerHTML = item.img ? `<img src="${item.img}" alt="">` : ICONS[cat.icon];
  $('optName').textContent = tf(item);
  $('noteBox').value = '';
  $('qtyNum').textContent = '1';

  $('meatGroup').classList.toggle('hidden', !cat.hasMeat);
  $('eggGroup').classList.toggle('hidden', !cat.hasEgg);
  $('sweetGroup').classList.toggle('hidden', !(cat.hasSweet && !item.noSweet));
  $('breadTypeGroup').classList.toggle('hidden', !cat.hasBreadType);

  if(cat.hasMeat) renderChoiceGroup('meatChoices', MEAT_OPTIONS, 'meat', state.pendingSelection.meat, false);
  if(cat.hasEgg) renderChoiceGroup('eggChoices', EGG_OPTIONS, 'egg', state.pendingSelection.egg, false);
  if(cat.hasSweet && !item.noSweet) renderChoiceGroup('sweetChoices', SWEET_OPTIONS, 'sweet', state.pendingSelection.sweet, false);
  if(cat.hasBreadType) renderChoiceGroup('breadTypeChoices', BREAD_TYPE_OPTIONS, 'bread', state.pendingSelection.bread, true);

  updateOptBasePrice();
  updateOptAddPrice();
  $('optModal').classList.add('show');
}

function breadPriceFor(item, breadId){
  if(item.fixedPrice) return item.fixedPrice;
  return breadId === 'bun' ? 40 : 50;
}

function updateOptBasePrice(){
  const item = state.pendingItem;
  const cat = state.pendingCategory;
  if(cat.hasBreadType){
    const p = breadPriceFor(item, state.pendingSelection.bread);
    $('optBasePrice').textContent = money(p);
  } else {
    $('optBasePrice').textContent = money(item.price);
  }
}

function renderChoiceGroup(containerId, options, groupKey, selectedId, isBreadGroup){
  const container = $(containerId);
  container.innerHTML = options.map(opt => {
    let extraLabel = '';
    if(!isBreadGroup && opt.extra){
      extraLabel = `<span class="opt-choice-extra">+${money(opt.extra)}</span>`;
    }
    return `
    <div class="opt-choice ${opt.id===selectedId?'selected':''}" data-group="${groupKey}" data-id="${opt.id}">
      <div class="opt-choice-left">
        <div class="radio-dot"><div class="fill"></div></div>
        <span class="opt-choice-name">${to(opt)}</span>
      </div>
      ${extraLabel}
    </div>`;
  }).join('');
  container.querySelectorAll('.opt-choice').forEach(node => {
    node.addEventListener('click', () => {
      state.pendingSelection[groupKey] = node.dataset.id;
      renderChoiceGroup(containerId, options, groupKey, node.dataset.id, isBreadGroup);
      updateOptBasePrice();
      updateOptAddPrice();
    });
  });
}

function computeUnitPrice(item, cat, selection){
  let price;
  if(cat.hasBreadType){
    price = breadPriceFor(item, selection.bread);
  } else {
    price = item.price;
  }
  if(selection.meat){
    const m = MEAT_OPTIONS.find(o => o.id === selection.meat);
    if(m) price += m.extra;
  }
  if(selection.egg){
    const eg = EGG_OPTIONS.find(o => o.id === selection.egg);
    if(eg) price += eg.extra;
  }
  return price;
}

function updateOptAddPrice(){
  const item = state.pendingItem;
  const cat = state.pendingCategory;
  const unit = computeUnitPrice(item, cat, state.pendingSelection);
  $('optAddPrice').textContent = money(unit * state.pendingSelection.qty);
}

function bindOptionModalEvents(){
  $('qtyMinus').addEventListener('click', () => {
    if(state.pendingSelection.qty > 1){
      state.pendingSelection.qty--;
      $('qtyNum').textContent = state.pendingSelection.qty;
      updateOptAddPrice();
    }
  });
  $('qtyPlus').addEventListener('click', () => {
    state.pendingSelection.qty++;
    $('qtyNum').textContent = state.pendingSelection.qty;
    updateOptAddPrice();
  });
  $('optCancelBtn').addEventListener('click', () => $('optModal').classList.remove('show'));

  $('optAddBtn').addEventListener('click', () => {
    const item = state.pendingItem;
    const cat = state.pendingCategory;
    const sel = state.pendingSelection;
    const unit = computeUnitPrice(item, cat, sel);
    const line = {
      lineId: 'l' + Date.now() + Math.random().toString(16).slice(2,6),
      itemId: item.id,
      name: tf(item),
      unitPrice: unit,
      qty: sel.qty,
      meat: sel.meat ? to(MEAT_OPTIONS.find(o=>o.id===sel.meat)) : null,
      egg: sel.egg ? to(EGG_OPTIONS.find(o=>o.id===sel.egg)) : null,
      sweet: sel.sweet ? to(SWEET_OPTIONS.find(o=>o.id===sel.sweet)) : null,
      bread: sel.bread ? to(BREAD_TYPE_OPTIONS.find(o=>o.id===sel.bread)) : null,
      note: $('noteBox').value.trim(),
    };
    state.cart.push(line);
    $('optModal').classList.remove('show');
    updateCartBar();
    showToast(t('toastAdded', line.name));
  });
}

/* =========================================================================
   CART BAR + CART SHEET
   ========================================================================= */
function cartCount(){ return state.cart.reduce((s,l)=>s+l.qty,0); }
function cartTotal(){ return state.cart.reduce((s,l)=>s+l.unitPrice*l.qty,0); }

function updateCartBar(){
  const bar = $('cartBar');
  if(!state.cart.length){ bar.classList.add('hidden'); return; }
  bar.classList.remove('hidden');
  $('cartCount').textContent = `${cartCount()} ${t('items')}`;
  $('cartTotal').textContent = money(cartTotal());
}

function bindCartEvents(){
  $('openCartBtn').addEventListener('click', () => {
    $('cartSub').textContent = `${t('tableLabel')} ${state.tableNumber || '–'}`;
    renderCartLines();
    $('cartModal').classList.add('show');
  });
  $('cartCloseBtn').addEventListener('click', () => $('cartModal').classList.remove('show'));

  $('checkoutBtn').addEventListener('click', () => {
    $('confirmQ').innerHTML = t('confirmQ', state.tableNumber || '–');
    $('checkoutConfirmModal').classList.add('show');
  });
  $('confirmCancelBtn').addEventListener('click', () => $('checkoutConfirmModal').classList.remove('show'));

  $('confirmSendBtn').addEventListener('click', async () => {
    // 1. จัดเตรียมข้อมูลออเดอร์สำหรับส่งขึ้น Firebase
    // หมายเหตุ: Firebase ไม่รองรับ Object ประเภท Date() โดยตรง จึงต้องแปลงเป็น String แบบ ISO ก่อน
    const orderData = { 
      id: 'o' + Date.now(), 
      time: new Date().toISOString(), 
      tableNumber: state.tableNumber || 'Takeaway', // เพิ่มเบอร์โต๊ะเข้าไปเพื่อให้แอดมินรู้ว่าส่งไปโต๊ะไหน
      lines: state.cart.slice(), 
      total: cartTotal(),
      status: 'pending' // เพิ่มสถานะเพื่อให้ฝั่งแอดมินนำไปจัดการต่อได้ง่าย
    };

    try {
      // 2. ส่งข้อมูลขึ้น Firebase
      const ordersRef = window.ref(window.db, 'orders'); // อ้างอิงไปที่ฐานข้อมูลชื่อ 'orders'
      await window.push(ordersRef, orderData); // ยิงข้อมูลขึ้น Server

      // 3. บันทึกลง state ของลูกค้าเพื่อให้หน้าจอมือถือลูกค้ารีเฟรชและแสดงบิลได้
      // (แปลงเวลากลับเป็น Date() เพื่อให้หน้า Active View เดิมทำงานได้ปกติ)
      state.activeOrders.push({
        ...orderData,
        time: new Date() 
      });

      // 4. ล้างตะกร้าและสลับหน้าจอ (เหมือนโค้ดเดิมของคุณ)
      state.cart = [];
      $('checkoutConfirmModal').classList.remove('show');
      $('cartModal').classList.remove('show');
      updateCartBar();
      showScreen('active');
      showToast(t('toastSent'));

    } catch (error) {
      console.error("Firebase Error: ", error);
      alert("เกิดข้อผิดพลาดในการส่งออเดอร์ กรุณาตรวจสอบอินเทอร์เน็ตและลองใหม่อีกครั้ง");
    }
  });

  $('restartBtn').addEventListener('click', () => {
    state.cart = [];
    state.activeOrders = [];
    state.tableNumber = null;
    state.lang = null;
    showScreen('menu');
    $('mainHeader').classList.add('hidden');
    $('menuControls').classList.add('hidden');
    $('menuView').classList.add('hidden');
    $('tableInput').value = '';
    $('entryTableStep').classList.add('hidden');
    $('langGrid').classList.remove('hidden');
    $('entryStep1Label').classList.remove('hidden');
    $('entryModal').classList.add('show');
  });

  $('submitReviewBtn').addEventListener('click', () => {
    $('reviewModal').classList.remove('show');
    showToast(t('toastReview'));
  });
  $('skipReviewBtn').addEventListener('click', () => $('reviewModal').classList.remove('show'));
}

function renderCartLines(){
  const wrap = $('cartLines');
  const summaryWrap = $('cartSummaryWrap');
  if(!state.cart.length){
    wrap.innerHTML = `<div class="cart-empty">
      <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.5"><path d="M4 6h2l1.4 10.4A2 2 0 0 0 9.4 18h7.2a2 2 0 0 0 2-1.6L20 8H7"/><circle cx="10" cy="21" r="1"/><circle cx="17" cy="21" r="1"/></svg>
      <div>${t('emptyCart')}</div>
    </div>`;
    summaryWrap.classList.add('hidden');
    return;
  }
  wrap.innerHTML = state.cart.map(line => {
    const opts = [line.bread, line.meat, line.egg, line.sweet].filter(Boolean).join(' · ');
    return `
    <div class="cart-line">
      <div class="cart-line-main">
        <div class="cart-line-top">
          <div class="cart-line-name">${line.name}</div>
          <div class="cart-line-price">${money(line.unitPrice*line.qty)}</div>
        </div>
        ${opts ? `<div class="cart-line-opts">${opts}</div>` : ''}
        ${line.note ? `<div class="cart-line-note">${t('note')}: ${line.note}</div>` : ''}
        <div class="cart-line-bottom">
          <div class="cart-line-qty">
            <button class="mini-qty-btn" data-act="minus" data-id="${line.lineId}">–</button>
            <span>${line.qty}</span>
            <button class="mini-qty-btn" data-act="plus" data-id="${line.lineId}">+</button>
          </div>
          <button class="remove-link" data-act="remove" data-id="${line.lineId}">×</button>
        </div>
      </div>
    </div>`;
  }).join('');

  wrap.querySelectorAll('[data-act]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const idx = state.cart.findIndex(l => l.lineId === id);
      if(idx === -1) return;
      if(btn.dataset.act === 'plus') state.cart[idx].qty++;
      if(btn.dataset.act === 'minus'){ state.cart[idx].qty--; if(state.cart[idx].qty<=0) state.cart.splice(idx,1); }
      if(btn.dataset.act === 'remove') state.cart.splice(idx,1);
      renderCartLines();
      updateCartBar();
    });
  });

  $('cartSubtotal').textContent = money(cartTotal());
  $('cartGrandTotal').textContent = money(cartTotal());
  summaryWrap.classList.remove('hidden');
}

/* =========================================================================
   ACTIVE ORDERS VIEW
   ========================================================================= */
function renderActiveView(){
  const wrap = $('activeView');
  if(!state.activeOrders.length){
    wrap.innerHTML = `<div class="cart-empty" style="padding-top:80px;">${t('noActiveOrders')}</div>`;
    return;
  }
  wrap.innerHTML = state.activeOrders.map((order, idx) => {
    const timeStr = order.time.toLocaleTimeString(state.lang === 'th' ? 'th-TH' : (state.lang === 'zh' ? 'zh-CN' : 'en-US'), {hour:'2-digit', minute:'2-digit'});
    return `
    <div class="receipt-card">
      <div class="receipt-head">
        <div>
          <div class="receipt-title">${t('orderNum', idx+1)} · ${t('tableLabel')} ${state.tableNumber || '–'}</div>
          <div class="sheet-sub">${t('sentAt', timeStr)}</div>
        </div>
        <div class="status-badge"><span class="status-dot"></span>${t('preparing')}</div>
      </div>
      <div class="receipt-divider"></div>
      ${order.lines.map(line => {
        const opts = [line.bread, line.meat, line.egg, line.sweet].filter(Boolean).join(' · ');
        return `
        <div class="receipt-line">
          <div>
            <div class="receipt-line-name">${line.qty}x ${line.name}</div>
            ${opts ? `<div class="receipt-line-opts">${opts}</div>` : ''}
            ${line.note ? `<div class="receipt-line-opts">${t('note')}: ${line.note}</div>` : ''}
          </div>
          <div>${money(line.unitPrice*line.qty)}</div>
        </div>`;
      }).join('')}
      <div class="receipt-total"><span>${t('orderTotal')}</span><span>${money(order.total)}</span></div>
    </div>`;
  }).join('') + `<button class="order-more-btn" id="orderMoreBtn">+ ${t('addMore')}</button>`;

  $('orderMoreBtn')?.addEventListener('click', () => showScreen('menu'));
}

function showScreen(name){
  state.screen = name;
  $('menuView').classList.toggle('hidden', name !== 'menu');
  $('menuControls').classList.toggle('hidden', name !== 'menu');
  $('activeView').classList.toggle('hidden', name !== 'active');
  $('thankyouView').classList.toggle('hidden', name !== 'thankyou');
  if(name === 'active') renderActiveView();
  window.scrollTo({top:0, behavior:'smooth'});
}

/* =========================================================================
   TOAST
   ========================================================================= */
let toastTimer = null;
function showToast(msg){
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

/* =========================================================================
   STAFF PIN GATE (stub — full Admin Dashboard ships in the next phase)
   ========================================================================= */
function bindPinEvents(){
  $('staffLink').addEventListener('click', () => openPinModal());
  $('adminStubBackBtn').addEventListener('click', () => {
    $('adminStubModal').classList.remove('show');
  });

  $('pinPad').querySelectorAll('.pin-key').forEach(key => {
    key.addEventListener('click', () => {
      const k = key.dataset.key;
      if(k === 'cancel'){ $('pinModal').classList.remove('show'); return; }
      if(k === 'back'){ state.pinBuffer = state.pinBuffer.slice(0,-1); renderPinDots(); return; }
      if(state.pinBuffer.length >= 4) return;
      state.pinBuffer += k;
      renderPinDots();
      if(state.pinBuffer.length === 4) checkPin();
    });
  });
}

function openPinModal(){
  state.pinBuffer = '';
  $('pinError').classList.add('hidden');
  renderPinDots();
  $('pinModal').classList.add('show');
}

function renderPinDots(){
  const dots = document.querySelectorAll('#pinDots .pin-dot');
  dots.forEach((dot, i) => dot.classList.toggle('filled', i < state.pinBuffer.length));
}

function checkPin(){
  if(state.pinBuffer === ADMIN_PIN){
    setTimeout(() => {
      $('pinModal').classList.remove('show');
      $('adminStubModal').classList.add('show');
    }, 150);
  } else {
    $('pinError').classList.remove('hidden');
    setTimeout(() => {
      state.pinBuffer = '';
      renderPinDots();
    }, 400);
  }
}

/* =========================================================================
   STATIC OVERLAY CLOSE (click outside to dismiss, except entry/pin flows)
   ========================================================================= */
function bindStaticOverlayClose(){
  document.querySelectorAll('.overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if(e.target !== overlay) return;
      if(['entryModal','pinModal'].includes(overlay.id)) return;
      overlay.classList.remove('show');
    });
  });
}

init();

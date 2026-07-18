/* =========================================================================
   Bhajipang — Admin Dashboard
   PIN login, real-time order notifications, table management, and menu
   CRUD. Shares its mock menu data and live-order feed with the customer
   app (index.html / script.js) via localStorage — open both pages in two
   tabs on the same browser to see live sync in action:
     - bhajipang_live_orders        (customer -> admin: new orders)
     - bhajipang_menu_overrides     (admin -> customer: stock/hidden/price)
     - bhajipang_category_overrides (admin -> customer: add-on toggles)
     - bhajipang_custom_items       (admin -> customer: newly added items)
   ========================================================================= */

const ADMIN_PIN = '6944';
const $ = (id) => document.getElementById(id);
const money = (n) => '฿' + n.toLocaleString('en-US');

const LS_ORDERS = 'bhajipang_live_orders';
const LS_ITEM_OVERRIDES = 'bhajipang_menu_overrides';
const LS_CATEGORY_OVERRIDES = 'bhajipang_category_overrides';
const LS_CUSTOM_ITEMS = 'bhajipang_custom_items';
const LS_TABLES_ARCHIVED = 'bhajipang_admin_archived_orders'; // orders already checked out
const LS_MUTED = 'bhajipang_admin_muted';

const NOTIFY_SOUND_URL = 'https://assets.mixkit.co/sfx/preview/mixkit-bell-notification-933.mp3';
const TABLE_COUNT = 12;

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
const MENU_DB = [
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

/* =========================================================================
   STATE
   ========================================================================= */
let state = {
  pinBuffer: '',
  muted: localStorage.getItem(LS_MUTED) === '1',
  activeTab: 'tables',
  activeMenuCat: MENU_DB[0].key,
  orders: [],                 // live orders, newest last: {id, table, time, lines, total, status}
  archivedIds: new Set(JSON.parse(localStorage.getItem(LS_TABLES_ARCHIVED) || '[]')),
  selectedTables: new Set(),  // for merge
  mergedGroups: [],           // [{host, members:[...]}]
  detailTable: null,
  splitWays: 2,
};

function tf(item){ return item.en || item.th; }

/* =========================================================================
   AUDIO: unlock on login, play on new order
   ========================================================================= */
let audioCtx = null;
const notifyAudio = new Audio(NOTIFY_SOUND_URL);
notifyAudio.preload = 'auto';

function unlockAudio(){
  // Mobile browsers block audio until a real user gesture plays something.
  // The PIN login button click is that gesture — play + immediately pause
  // silently so later programmatic play() calls are allowed.
  try{
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if(Ctx && !audioCtx) audioCtx = new Ctx();
    if(audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }catch(e){}
  notifyAudio.volume = 0;
  notifyAudio.play().then(() => {
    notifyAudio.pause();
    notifyAudio.currentTime = 0;
    notifyAudio.volume = 1;
  }).catch(() => { notifyAudio.volume = 1; });
}

function playNotifySound(){
  if(state.muted) return;
  notifyAudio.currentTime = 0;
  notifyAudio.play().catch(() => beepFallback());
}

function beepFallback(){
  // Robust fallback if the network sound file can't load (e.g. offline demo)
  try{
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = audioCtx || new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 880;
    gain.gain.value = 0.15;
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.setValueAtTime(660, ctx.currentTime + 0.12);
    osc.stop(ctx.currentTime + 0.28);
  }catch(e){}
}

/* =========================================================================
   PIN LOGIN
   ========================================================================= */
function renderPinDots(){
  document.querySelectorAll('#pinDots .pin-dot').forEach((dot,i) => dot.classList.toggle('filled', i < state.pinBuffer.length));
}
function bindPinPad(){
  $('pinPad').querySelectorAll('.pin-key').forEach(key => {
    key.addEventListener('click', () => {
      const k = key.dataset.key;
      if(k === 'cancel'){ window.location.href = 'index.html'; return; }
      if(k === 'back'){ state.pinBuffer = state.pinBuffer.slice(0,-1); renderPinDots(); return; }
      if(state.pinBuffer.length >= 4) return;
      state.pinBuffer += k;
      renderPinDots();
      if(state.pinBuffer.length === 4) checkPin();
    });
  });
}
function checkPin(){
  if(state.pinBuffer === ADMIN_PIN){
    unlockAudio(); // critical: must happen on this user-gesture click
    setTimeout(() => {
      $('loginScreen').classList.add('hidden');
      $('adminApp').classList.remove('hidden');
      startDashboard();
    }, 150);
  } else {
    $('pinError').classList.remove('hidden');
    setTimeout(() => { state.pinBuffer = ''; renderPinDots(); }, 400);
  }
}

/* =========================================================================
   DASHBOARD BOOT
   ========================================================================= */
function startDashboard(){
  // ใช้ Firebase ดึงออเดอร์แทนฟังก์ชัน loadOrdersFromStorage() เดิม
  listenForFirebaseOrders(); 
  
  renderMuteButton();
  bindTabNav();
  bindTables();
  bindOrders();
  bindMenu();
  renderTables();
  renderOrders();
  renderMenuCatTabs();
  renderMenuPanel();
  
  // ยังคง Event 'storage' ไว้สำหรับการทำงานส่วนอื่น เช่น การตั้งค่าเปิด/ปิดเมนู[cite: 7]
  window.addEventListener('storage', onStorageEvent); 
  $('logoutBtn').addEventListener('click', () => window.location.href = 'index.html');
}

function loadOrdersFromStorage(){
  try{
    const list = JSON.parse(localStorage.getItem(LS_ORDERS) || '[]');
    state.orders = list.filter(o => !state.archivedIds.has(o.id));
  }catch(e){ state.orders = []; }
}

function onStorageEvent(e){
  if(e.key === LS_ORDERS){
    const before = state.orders.map(o => o.id);
    loadOrdersFromStorage();
    const isNew = state.orders.some(o => !before.includes(o.id));
    if(isNew){ playNotifySound(); }
    renderOrders();
    renderTables();
  }
}

/* =========================================================================
   MUTE TOGGLE
   ========================================================================= */
function renderMuteButton(){
  $('muteToggle').classList.toggle('muted', state.muted);
  $('soundIconOn').classList.toggle('hidden', state.muted);
  $('soundIconOff').classList.toggle('hidden', !state.muted);
}
$('muteToggle').addEventListener('click', () => {
  state.muted = !state.muted;
  localStorage.setItem(LS_MUTED, state.muted ? '1' : '0');
  renderMuteButton();
  showToast(state.muted ? 'Notifications muted' : 'Notifications unmuted');
});

/* =========================================================================
   TAB NAV
   ========================================================================= */
function bindTabNav(){
  $('adminTabs').querySelectorAll('.admin-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.panel;
      $('adminTabs').querySelectorAll('.admin-tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.panel').forEach(p => p.classList.toggle('active', p.id === btn.dataset.panel + 'Panel'));
    });
  });
}

/* =========================================================================
   TABLES
   ========================================================================= */
function ordersForTableGroup(tableNum){
  const hostGroup = state.mergedGroups.find(g => g.members.includes(tableNum));
  const members = hostGroup ? hostGroup.members : [tableNum];
  return state.orders.filter(o => members.includes(String(o.table)) || members.includes(Number(o.table)));
}
function tableBillTotal(tableNum){
  return ordersForTableGroup(tableNum).reduce((s,o) => s + o.total, 0);
}
function isTableOccupied(tableNum){
  return ordersForTableGroup(tableNum).length > 0;
}
function tableMergeInfo(tableNum){
  const g = state.mergedGroups.find(gr => gr.members.includes(tableNum));
  if(!g) return null;
  return g;
}

function renderTables(){
  const grid = $('tableGrid');
  grid.innerHTML = Array.from({length:TABLE_COUNT}, (_,i) => i+1).map(num => {
    const occupied = isTableOccupied(num);
    const bill = tableBillTotal(num);
    const merge = tableMergeInfo(num);
    const isHost = merge && merge.host === num;
    const selected = state.selectedTables.has(num);
    return `
    <div class="table-card ${occupied?'occupied':''} ${selected?'selected':''}" data-table="${num}">
      <div class="table-select-check ${selected?'on':''}" data-select="${num}"></div>
      <div class="table-card-top">
        <div class="table-num">${num}</div>
        <span class="table-status ${occupied?'occupied':'empty'}">${occupied?'Occupied':'Empty'}</span>
      </div>
      ${merge ? `<div class="table-merge-tag">${isHost ? 'Host of merged group' : `Merged into table ${merge.host}`}</div>` : ''}
      <div class="table-bill">${occupied ? money(bill) : '—'}</div>
      <div class="table-card-actions">
        <button class="btn-inline" data-view="${num}" ${!occupied?'disabled':''}>View</button>
        ${merge ? `<button class="btn-inline danger" data-unmerge="${num}">Unmerge</button>` : ''}
      </div>
    </div>`;
  }).join('');

  grid.querySelectorAll('[data-select]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const n = Number(el.dataset.select);
      state.selectedTables.has(n) ? state.selectedTables.delete(n) : state.selectedTables.add(n);
      renderTables();
      updateMergeButtons();
    });
  });
  grid.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', (e) => { e.stopPropagation(); openTableDetail(Number(btn.dataset.view)); });
  });
  grid.querySelectorAll('[data-unmerge]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const n = Number(btn.dataset.unmerge);
      state.mergedGroups = state.mergedGroups.filter(g => !g.members.includes(n));
      renderTables();
      showToast(`Table ${n} unmerged`);
    });
  });
}

function updateMergeButtons(){
  $('mergeBtn').disabled = state.selectedTables.size < 2;
  $('clearSelectionBtn').disabled = state.selectedTables.size === 0;
}

function bindTables(){
  $('mergeBtn').addEventListener('click', () => {
    const members = Array.from(state.selectedTables).sort((a,b)=>a-b);
    $('mergeQ').innerHTML = `Merge tables <b>${members.join(', ')}</b>?`;
    $('mergeSub').textContent = `Table ${members[0]} will become the host — all bills combine there.`;
    $('mergeModal').classList.add('show');
  });
  $('confirmMergeBtn').addEventListener('click', () => {
    const members = Array.from(state.selectedTables).sort((a,b)=>a-b);
    state.mergedGroups = state.mergedGroups.filter(g => !g.members.some(m => members.includes(m)));
    state.mergedGroups.push({ host: members[0], members });
    state.selectedTables.clear();
    $('mergeModal').classList.remove('show');
    renderTables();
    updateMergeButtons();
    showToast('Tables merged');
  });
  $('cancelMergeBtn').addEventListener('click', () => $('mergeModal').classList.remove('show'));
  $('clearSelectionBtn').addEventListener('click', () => {
    state.selectedTables.clear();
    renderTables();
    updateMergeButtons();
  });

  $('tableDetailCloseBtn').addEventListener('click', () => $('tableDetailModal').classList.remove('show'));
  $('clearTableBtn').addEventListener('click', () => {
    $('confirmClearQ').innerHTML = `Confirm clearing table <b>${state.detailTable}</b>?`;
    $('confirmClearModal').classList.add('show');
  });
  $('cancelClearBtn').addEventListener('click', () => $('confirmClearModal').classList.remove('show'));
  $('confirmClearBtn').addEventListener('click', () => {
    const group = tableMergeInfo(state.detailTable);
    const members = group ? group.members : [state.detailTable];
    const toArchive = state.orders.filter(o => members.includes(String(o.table)) || members.includes(Number(o.table)));
    toArchive.forEach(o => state.archivedIds.add(o.id));
    localStorage.setItem(LS_TABLES_ARCHIVED, JSON.stringify(Array.from(state.archivedIds)));
    state.orders = state.orders.filter(o => !toArchive.includes(o));
    state.mergedGroups = state.mergedGroups.filter(g => g !== group);
    $('confirmClearModal').classList.remove('show');
    $('tableDetailModal').classList.remove('show');
    renderTables();
    renderOrders();
    showToast(`Table ${state.detailTable} cleared`);
  });

  $('splitBillBtn').addEventListener('click', () => openSplitModal());
  $('splitCloseBtn').addEventListener('click', () => $('splitModal').classList.remove('show'));
  $('splitMinus').addEventListener('click', () => { if(state.splitWays>2) state.splitWays--; renderSplit(); });
  $('splitPlus').addEventListener('click', () => { if(state.splitWays<10) state.splitWays++; renderSplit(); });
}

function openTableDetail(num){
  state.detailTable = num;
  const group = tableMergeInfo(num);
  const orders = ordersForTableGroup(num);
  const total = orders.reduce((s,o)=>s+o.total,0);
  $('tableDetailTitle').textContent = group ? `Table ${num} (merged: ${group.members.join(', ')})` : `Table ${num}`;
  $('tableDetailSub').textContent = `${orders.length} order${orders.length!==1?'s':''} · ${money(total)} total`;
  $('tableDetailOrders').innerHTML = orders.map(o => renderOrderCard(o, false)).join('') || `<div class="empty-state">No orders yet</div>`;
  $('tableDetailModal').classList.add('show');
}

function openSplitModal(){
  state.splitWays = 2;
  const orders = ordersForTableGroup(state.detailTable);
  const total = orders.reduce((s,o)=>s+o.total,0);
  $('splitModal').dataset.total = total;
  renderSplit();
  $('splitModal').classList.add('show');
}
function renderSplit(){
  const total = Number($('splitModal').dataset.total || 0);
  $('splitTotalLabel').textContent = `Total ${money(total)}`;
  $('splitWays').textContent = state.splitWays;
  const per = Math.ceil(total / state.splitWays);
  $('splitResults').innerHTML = Array.from({length:state.splitWays}, (_,i) =>
    `<div class="split-result-row"><span>Guest ${i+1}</span><span>${money(i === state.splitWays-1 ? total - per*(state.splitWays-1) : per)}</span></div>`
  ).join('');
}

/* =========================================================================
   ORDERS PANEL
   ========================================================================= */
function renderOrderCard(o, showTable=true){
  const timeStr = new Date(o.time).toLocaleTimeString('en-US', {hour:'2-digit', minute:'2-digit'});
  return `
  <div class="order-card ${o.status==='new'?'is-new':''}">
    <div class="order-card-head">
      <div>
        ${showTable ? `<span class="order-table-chip">Table ${o.table}</span>` : ''}
        <div class="order-meta">Sent at ${timeStr}</div>
      </div>
    </div>
    <div class="order-lines">
      ${o.lines.map(line => {
        const opts = [line.bread, line.meat, line.egg, line.sweet].filter(Boolean).join(' · ');
        return `
        <div class="order-line-row">
          <div>
            <div class="order-line-name">${line.qty}x ${line.name}</div>
            ${opts ? `<div class="order-line-opts">${opts}</div>` : ''}
            ${line.note ? `<div class="order-line-note">Note: ${line.note}</div>` : ''}
          </div>
          <div>${money(line.unitPrice*line.qty)}</div>
        </div>`;
      }).join('')}
    </div>
    <div class="order-total-row"><span>Total</span><span>${money(o.total)}</span></div>
  </div>`;
}

function listenForFirebaseOrders() {
  const ordersRef = window.ref(window.db, 'orders');
  
  window.onValue(ordersRef, (snapshot) => {
    const data = snapshot.val();
    
    if (!data) {
      state.orders = [];
      renderOrders();
      renderTables();
      return;
    }

    // แปลง Object จาก Firebase เป็น Array
    const ordersArray = Object.keys(data).map(key => ({
      firebaseKey: key,
      ...data[key]
    }));

    // กรองเก็บไว้เฉพาะออเดอร์ที่ยังไม่ถูก Archive (เคลียร์โต๊ะไปแล้ว) ตามเงื่อนไขเดิมของระบบ
    const activeOrders = ordersArray.filter(o => !state.archivedIds.has(o.id));

    // เช็คว่ามีออเดอร์ใหม่เข้ามาหรือไม่ เพื่อกระตุ้นเสียงแจ้งเตือน
    const isNewOrder = activeOrders.length > state.orders.length;
    if (isNewOrder && state.orders.length > 0) {
      playNotifySound(); 
    }

    // อัปเดต state ปัจจุบันและเรนเดอร์หน้าจอใหม่
    state.orders = activeOrders;
    renderOrders();
    renderTables();
  });
}

function renderOrders(){
  const wrap = $('ordersList');
  const sorted = state.orders.slice().sort((a,b) => new Date(b.time) - new Date(a.time));
  wrap.innerHTML = sorted.map(o => renderOrderCard(o)).join('') || `
    <div class="empty-state">
      <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.5"><path d="M4 6h16M4 12h16M4 18h10"/></svg>
      <div>No active orders yet — they'll appear here in real time.</div>
    </div>`;
  const badge = $('ordersBadge');
  if(sorted.length){ badge.textContent = sorted.length; badge.classList.remove('hidden'); }
  else badge.classList.add('hidden');
}

function bindOrders(){
  $('simulateOrderBtn').addEventListener('click', () => {
    const cat = MENU_DB[Math.floor(Math.random()*MENU_DB.length)];
    const item = cat.items[Math.floor(Math.random()*cat.items.length)];
    const qty = 1 + Math.floor(Math.random()*3);
    const price = item.price || item.fixedPrice || 40;
    const table = 1 + Math.floor(Math.random()*TABLE_COUNT);
    const notes = ['ไม่เผ็ด', 'no vegetables', '少冰', ''];
    const order = {
      id: 'sim' + Date.now(),
      table,
      time: new Date().toISOString(),
      lines: [{ name: tf(item), qty, unitPrice: price, note: notes[Math.floor(Math.random()*notes.length)] }],
      total: price*qty,
      status: 'new',
    };
    const list = JSON.parse(localStorage.getItem(LS_ORDERS) || '[]');
    list.push(order);
    localStorage.setItem(LS_ORDERS, JSON.stringify(list));
    state.orders.push(order);
    playNotifySound();
    renderOrders();
    renderTables();
    showToast(`New test order — Table ${table}`);
  });
}

/* =========================================================================
   MENU MANAGEMENT
   ========================================================================= */
function saveItemOverride(id, patch){
  const overrides = JSON.parse(localStorage.getItem(LS_ITEM_OVERRIDES) || '{}');
  overrides[id] = { ...(overrides[id]||{}), ...patch };
  localStorage.setItem(LS_ITEM_OVERRIDES, JSON.stringify(overrides));
}
function saveCategoryOverride(key, patch){
  const overrides = JSON.parse(localStorage.getItem(LS_CATEGORY_OVERRIDES) || '{}');
  overrides[key] = { ...(overrides[key]||{}), ...patch };
  localStorage.setItem(LS_CATEGORY_OVERRIDES, JSON.stringify(overrides));
}

function renderMenuCatTabs(){
  const wrap = $('menuCatTabs');
  wrap.innerHTML = MENU_DB.map(cat => `<button class="tab-btn ${cat.key===state.activeMenuCat?'active':''}" data-cat="${cat.key}">${cat.en}</button>`).join('');
  wrap.querySelectorAll('[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeMenuCat = btn.dataset.cat;
      renderMenuCatTabs();
      renderMenuPanel();
    });
  });
}

function renderMenuPanel(){
  const cat = MENU_DB.find(c => c.key === state.activeMenuCat);
  $('catToggles').innerHTML = ['hasMeat','hasEgg','hasSweet','hasBreadType'].map(flag => {
    const labels = { hasMeat:'Require meat choice', hasEgg:'Require egg / topping', hasSweet:'Require sweetness level', hasBreadType:'Require bread type' };
    const id = `flag_${flag}`;
    return `
    <label class="cat-toggle-item" for="${id}">
      <span class="switch"><input type="checkbox" id="${id}" ${cat[flag]?'checked':''} data-flag="${flag}"><span class="switch-track"></span></span>
      ${labels[flag]}
    </label>`;
  }).join('');
  $('catToggles').querySelectorAll('[data-flag]').forEach(input => {
    input.addEventListener('change', () => {
      cat[input.dataset.flag] = input.checked;
      saveCategoryOverride(cat.key, { [input.dataset.flag]: input.checked });
      showToast('Add-on setting updated');
    });
  });

  $('menuItemsList').innerHTML = cat.items.filter(i => !i.deleted).map(item => {
    const price = item.price || item.fixedPrice || 0;
    return `
    <div class="menu-item-row ${item.outOfStock?'out-of-stock':''}">
      <div class="menu-item-icon">${ICONS[cat.icon] || ''}</div>
      <div class="menu-item-info">
        <div class="menu-item-name">${item.en}${item.hidden?' (hidden)':''}</div>
        <div class="menu-item-sub">${item.th} · ${item.zh}</div>
      </div>
      <div class="menu-item-price">${money(price)}</div>
      <div class="menu-item-flags">
        <button class="flag-btn ${item.outOfStock?'on-stock':''}" data-stock="${item.id}" title="Toggle out of stock">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="7" y1="7" x2="17" y2="17"/></svg>
        </button>
        <button class="flag-btn ${item.hidden?'on-hidden':''}" data-hide="${item.id}" title="Toggle hidden">
          <svg viewBox="0 0 24 24"><path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z"/><circle cx="12" cy="12" r="2.5"/></svg>
        </button>
        <button class="flag-btn delete" data-del="${item.id}" title="Delete item">
          <svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>
        </button>
      </div>
    </div>`;
  }).join('') || `<div class="empty-state">No items in this category.</div>`;

  $('menuItemsList').querySelectorAll('[data-stock]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = cat.items.find(i => i.id === btn.dataset.stock);
      item.outOfStock = !item.outOfStock;
      saveItemOverride(item.id, { outOfStock: item.outOfStock });
      renderMenuPanel();
      showToast(item.outOfStock ? `${item.en} marked out of stock` : `${item.en} back in stock`);
    });
  });
  $('menuItemsList').querySelectorAll('[data-hide]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = cat.items.find(i => i.id === btn.dataset.hide);
      item.hidden = !item.hidden;
      saveItemOverride(item.id, { hidden: item.hidden });
      renderMenuPanel();
      showToast(item.hidden ? `${item.en} hidden from customer menu` : `${item.en} now visible`);
    });
  });
  $('menuItemsList').querySelectorAll('[data-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = cat.items.find(i => i.id === btn.dataset.del);
      if(!confirm(`Delete "${item.en}"? This removes it from the customer menu.`)) return;
      item.deleted = true;
      saveItemOverride(item.id, { deleted: true });
      renderMenuPanel();
      showToast(`${item.en} deleted`);
    });
  });
}

function bindMenu(){
  $('addItemBtn').addEventListener('click', () => {
    $('itemModalTitle').textContent = 'Add menu item';
    $('itemModalCat').textContent = MENU_DB.find(c=>c.key===state.activeMenuCat).en;
    $('itemNameEn').value = ''; $('itemNameTh').value = ''; $('itemNameZh').value = ''; $('itemPrice').value = '';
    $('itemModal').classList.add('show');
  });
  $('cancelItemBtn').addEventListener('click', () => $('itemModal').classList.remove('show'));
  $('saveItemBtn').addEventListener('click', () => {
    const en = $('itemNameEn').value.trim();
    const th = $('itemNameTh').value.trim();
    const zh = $('itemNameZh').value.trim();
    const price = Number($('itemPrice').value);
    if(!en || !price){ showToast('Please fill in a name and price'); return; }
    const cat = MENU_DB.find(c => c.key === state.activeMenuCat);
    const newItem = { id: 'custom_' + Date.now(), en, th: th||en, zh: zh||en, price };
    cat.items.push(newItem);

    const customItems = JSON.parse(localStorage.getItem(LS_CUSTOM_ITEMS) || '{}');
    customItems[cat.key] = customItems[cat.key] || [];
    customItems[cat.key].push(newItem);
    localStorage.setItem(LS_CUSTOM_ITEMS, JSON.stringify(customItems));

    $('itemModal').classList.remove('show');
    renderMenuPanel();
    showToast(`${en} added to menu`);
  });
}

/* =========================================================================
   TOAST + OVERLAY CLOSE
   ========================================================================= */
let toastTimer = null;
function showToast(msg){
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}
document.querySelectorAll('.overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => { if(e.target === overlay) overlay.classList.remove('show'); });
});

/* =========================================================================
   INIT
   ========================================================================= */
bindPinPad();
renderPinDots();
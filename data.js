// Demo data. Restaurant names are made up for the campus demo.
// In the live build these come from Swiggy MCP:
//   restaurants  -> food.search_restaurants
//   menus/dishes -> food.get_restaurant_menu, food.search_menu
//   coupons      -> food.fetch_food_coupons / apply_food_coupon
//   order history-> food.get_food_orders / get_food_order_details
//   Instamart    -> instamart.search_products / your_go_to_items

const IMG = n => `img/${n}.jpg`;

const RESTAURANTS = [
  { id:'r1', name:'Biryani Junction', img:'biryani', rating:4.3, eta:'25-30 mins', cuisines:'Biryani, Mughlai, North Indian', area:'Raj Nagar', km:1.8, offer:'₹60 OFF', offerSub:'ABOVE ₹199', cft:350,
    menu:[
      { cat:'Recommended', items:[
        { id:'d1', name:'Mini Chicken Dum Biryani', price:99, veg:false, img:'biryani', rating:4.4, votes:312, desc:'Single-serve dum biryani with tender chicken, saffron rice and raita.', best:true },
        { id:'d2', name:'Chicken Dum Biryani', price:229, veg:false, img:'biryani', rating:4.5, votes:1240, desc:'Slow-cooked long grain basmati layered with marinated chicken. Serves 1.' },
        { id:'d3', name:'Veg Dum Biryani', price:169, veg:true, img:'friedrice', rating:4.1, votes:402, desc:'Seasonal vegetables and paneer cooked dum style with whole spices.' },
        { id:'d4', name:'Egg Biryani', price:179, veg:false, img:'biryani', rating:4.2, votes:288, desc:'Two boiled eggs, masala and fragrant biryani rice.' }
      ]},
      { cat:'Sides', items:[
        { id:'d5', name:'Butter Chicken with Naan', price:249, veg:false, img:'butterchicken', rating:4.3, votes:510, desc:'Creamy tomato gravy, two butter naan.' }
      ]}
    ]},
  { id:'r2', name:'Annapurna Thali House', img:'thali', rating:4.4, eta:'20-25 mins', cuisines:'North Indian, Thalis', area:'Campus Road', km:0.9, offer:'20% OFF', offerSub:'UPTO ₹50', cft:200,
    menu:[
      { cat:'Recommended', items:[
        { id:'d6', name:'Mini Thali', price:119, veg:true, img:'thali', rating:4.5, votes:860, desc:'Dal, seasonal sabzi, 3 rotis, rice, salad and pickle.', best:true },
        { id:'d7', name:'Special Paneer Thali', price:189, veg:true, img:'curry', rating:4.4, votes:610, desc:'Paneer butter masala, dal makhani, jeera rice, 2 butter rotis, sweet.' },
        { id:'d8', name:'Chole Kulche', price:99, veg:true, img:'chole', rating:4.2, votes:390, desc:'Spicy Amritsari chole with 2 soft kulchas and onions.' }
      ]}
    ]},
  { id:'r3', name:'Momo Point', img:'momos', rating:4.2, eta:'20-25 mins', cuisines:'Tibetan, Chinese', area:'Sector 9', km:1.2, offer:'ITEMS', offerSub:'AT ₹79', cft:150,
    menu:[
      { cat:'Recommended', items:[
        { id:'d9', name:'Veg Steamed Momos (8 pcs)', price:89, veg:true, img:'momos', rating:4.3, votes:740, desc:'Cabbage, carrot and onion filling with spicy red chutney.', best:true },
        { id:'d10', name:'Chicken Steamed Momos (8 pcs)', price:119, veg:false, img:'momos', rating:4.4, votes:920, desc:'Juicy minced chicken momos with schezwan dip.' },
        { id:'d11', name:'Chilli Garlic Noodles', price:129, veg:true, img:'noodles', rating:4.1, votes:330, desc:'Wok-tossed noodles with garlic and chilli.' }
      ]}
    ]},
  { id:'r4', name:'Roll Express', img:'roll', rating:4.1, eta:'15-20 mins', cuisines:'Rolls & Wraps, Fast Food', area:'Raj Nagar', km:0.6, offer:'₹40 OFF', offerSub:'ABOVE ₹149', cft:150,
    menu:[
      { cat:'Recommended', items:[
        { id:'d12', name:'Paneer Tikka Roll', price:99, veg:true, img:'roll', rating:4.2, votes:510, desc:'Smoky paneer tikka, onions and mint mayo in a flaky paratha.', best:true },
        { id:'d13', name:'Chicken Tikka Roll', price:119, veg:false, img:'roll', rating:4.3, votes:705, desc:'Char-grilled chicken tikka with pickled onions.' },
        { id:'d14', name:'Egg Roll', price:79, veg:false, img:'roll', rating:4.0, votes:260, desc:'Double egg, onions and green chutney.' }
      ]}
    ]},
  { id:'r5', name:'South Spice Express', img:'dosa', rating:4.5, eta:'25-30 mins', cuisines:'South Indian', area:'Kavi Nagar', km:2.3, offer:'FREE', offerSub:'DELIVERY', cft:200,
    menu:[
      { cat:'Recommended', items:[
        { id:'d15', name:'Masala Dosa', price:89, veg:true, img:'dosa', rating:4.6, votes:1320, desc:'Crisp dosa with potato masala, sambar and two chutneys.', best:true },
        { id:'d16', name:'Mysore Masala Dosa', price:109, veg:true, img:'dosa', rating:4.5, votes:640, desc:'Spicy red chutney spread, potato masala.' }
      ]}
    ]},
  { id:'r6', name:'Midnight Maggi Co.', img:'maggi', rating:4.0, eta:'15-20 mins', cuisines:'Snacks, Beverages', area:'Campus Gate 2', km:0.4, offer:'₹30 OFF', offerSub:'ABOVE ₹99', cft:120, late:true,
    menu:[
      { cat:'Recommended', items:[
        { id:'d17', name:'Masala Maggi', price:69, veg:true, img:'maggi', rating:4.2, votes:880, desc:'Classic masala noodles with veggies.', best:true },
        { id:'d18', name:'Cheese Maggi', price:89, veg:true, img:'maggi', rating:4.3, votes:520, desc:'Loaded with cheese and oregano.' },
        { id:'d19', name:'Cold Coffee', price:79, veg:true, img:'coffee', rating:4.1, votes:300, desc:'Thick cold coffee with ice cream.' },
        { id:'d20', name:'Samosa (2 pcs)', price:39, veg:true, img:'samosa', rating:4.2, votes:410, desc:'With tamarind and mint chutney.' }
      ]}
    ]},
  { id:'r7', name:'Bombay Bites', img:'pavbhaji', rating:4.2, eta:'25-30 mins', cuisines:'Street Food, Fast Food', area:'Raj Nagar', km:1.5, offer:'₹50 OFF', offerSub:'ABOVE ₹199', cft:180,
    menu:[
      { cat:'Recommended', items:[
        { id:'d21', name:'Pav Bhaji', price:99, veg:true, img:'pavbhaji', rating:4.3, votes:560, desc:'Butter-loaded bhaji with 2 pavs.', best:true },
        { id:'d22', name:'Grilled Veg Sandwich', price:89, veg:true, img:'sandwich', rating:4.1, votes:330, desc:'Triple-layer grilled sandwich with cheese.' }
      ]}
    ]},
  { id:'r8', name:'Pizza Nation', img:'pizza', rating:4.0, eta:'30-35 mins', cuisines:'Pizzas, Italian', area:'Sector 11', km:2.9, offer:'50% OFF', offerSub:'UPTO ₹100', cft:400,
    menu:[
      { cat:'Recommended', items:[
        { id:'d23', name:'Margherita Pizza (Regular)', price:199, veg:true, img:'pizza', rating:4.1, votes:410, desc:'Classic cheese and tomato.', best:true },
        { id:'d24', name:'Crispy Chicken Burger', price:149, veg:false, img:'burger', rating:4.0, votes:220, desc:'Fried chicken patty, lettuce and mayo.' }
      ]}
    ]},
  { id:'r9', name:'Wok This Way', img:'noodles', rating:4.1, eta:'30-35 mins', cuisines:'Chinese, Asian', area:'Kavi Nagar', km:2.6, offer:'₹75 OFF', offerSub:'ABOVE ₹249', cft:300,
    menu:[
      { cat:'Recommended', items:[
        { id:'d25', name:'Veg Hakka Noodles', price:139, veg:true, img:'noodles', rating:4.2, votes:410, desc:'Classic hakka noodles with veggies.', best:true },
        { id:'d26', name:'Chicken Fried Rice', price:169, veg:false, img:'friedrice', rating:4.3, votes:510, desc:'Egg, chicken and spring onion fried rice.' }
      ]}
    ]},
  { id:'r10', name:'Sugar Rush Bakery', img:'cake', rating:4.4, eta:'25-30 mins', cuisines:'Desserts, Bakery', area:'Raj Nagar', km:1.9, offer:'₹100 OFF', offerSub:'ABOVE ₹499', cft:300,
    menu:[
      { cat:'Recommended', items:[
        { id:'d27', name:'Chocolate Truffle Cake (500g)', price:449, veg:true, img:'cake', rating:4.6, votes:690, desc:'Rich dark chocolate layers.', best:true },
        { id:'d28', name:'Ice Cream Cone', price:69, veg:true, img:'icecream', rating:4.2, votes:150, desc:'Strawberry ice cream in a waffle cone.' }
      ]}
    ]}
];

const WOM = [
  ['Biryani','biryani'],['Thali','thali'],['Momos','momos'],['Rolls','roll'],['Dosa','dosa'],
  ['Pizza','pizza'],['Burger','burger'],['Noodles','noodles'],['Pav Bhaji','pavbhaji'],['Cake','cake']
];

// Past orders this month (what Budget tracks). Day = date in December.
const PAST_ORDERS = [
  { day:1,  rest:'Pizza Nation', item:'Margherita Pizza + Burger', amt:312, img:'pizza' },
  { day:2,  rest:'Biryani Junction', item:'Chicken Dum Biryani', amt:248, img:'biryani' },
  { day:4,  rest:'Wok This Way', item:'Chicken Fried Rice + Noodles', amt:296, img:'friedrice' },
  { day:6,  rest:'Biryani Junction', item:'Butter Chicken with Naan', amt:274, img:'butterchicken' },
  { day:9,  rest:'Momo Point', item:'Chicken Steamed Momos', amt:138, img:'momos' },
  { day:12, rest:'Roll Express', item:'Chicken Tikka Roll', amt:136, img:'roll' },
  { day:15, rest:'Annapurna Thali House', item:'Special Paneer Thali', amt:209, img:'thali' },
  { day:17, rest:'South Spice Express', item:'Masala Dosa', amt:103, img:'dosa' },
  { day:18, rest:'Midnight Maggi Co.', item:'Cheese Maggi + Cold Coffee', amt:144, img:'maggi' }
];
// Demo "today": 20 December. Budget month runs 1st to 31st.
const TODAY = 20, MONTH_DAYS = 31, MONTH_NAME = 'December';

const INSTAMART = [
  { id:'i1', name:'Maggi-style Masala Noodles', qty:'4 x 70 g', price:56, img:'maggi' },
  { id:'i2', name:'Classic Salted Potato Chips', qty:'90 g', price:30, img:'chips' },
  { id:'i3', name:'Frozen Punjabi Samosa', qty:'8 pcs', price:99, img:'samosa' },
  { id:'i4', name:'Fresh Lime Soda Mix', qty:'750 ml', price:45, img:'lemonade' },
  { id:'i5', name:'Instant Cold Coffee', qty:'200 ml', price:40, img:'coffee' },
  { id:'i6', name:'Vanilla Ice Cream Cup', qty:'125 ml', price:35, img:'icecream' }
];

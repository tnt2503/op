// ============================================================
// DỮ LIỆU SẢN PHẨM - One Piece Shop
// ============================================================
const products = [
  {
    id: 1,
    name: "Áo Thun Tay Ngắn Raglan",
    price: 200000,
    category: "Áo thun",
    images: ["../images/products/r1.jpg", "../images/products/r2.jpg", "../images/products/r3.jpg", "../images/products/r4.jpg", "../images/products/r5.jpg", "../images/products/r6.jpg", "../images/products/r7.jpg", "../images/products/r8.jpg", "../images/products/r9.jpg", "../images/products/r10.jpg"],
    description: "Thiết kế đơn giản nhưng không kém phần tinh tế, chất liệu cotton thoáng mát, mát lạnh, thấm hút mồ hôi, chiếc áo sẽ đồng hành cùng bạn trong mọi hoạt động.",
    variants: { color: ["Nâu", "Đỏ", "Lục", "Vàng", "Trắng"], size: ["S", "M", "L", "XL"] },
    stock: 20,
    featured: true
  },
  {
    id: 2,
    name: "Áo Thun Đen Tay Ngắn",
    price: 180000,
    category: "Áo thun",
    images: ["../images/products/d1.jpg", "../images/products/d2.jpg", "../images/products/d3.jpg", "../images/products/d4.jpg", "../images/products/d5.jpg", "../images/products/d6.jpg", "../images/products/d7.jpg", "../images/products/d8.jpg"],
    description: "Vải thun cotton poly 2 chiều, có khả năng hút ẩm, thoát khí tốt, tạo cảm giác thoải mái khi mặc.",
    variants: { color: ["Trắng", "Be", "Kem", "Đen"], size: ["M", "L", "XL"] },
    stock: 15,
    featured: false
  },
  {
    id: 3,
    name: "Áo Thun Cổ Polo Tay Ngắn",
    price: 280000,
    category: "Áo thun",
    images: ["../images/products/p1.jpg", "../images/products/p2.jpg", "../images/products/p3.jpg", "../images/products/p4.jpg", "../images/products/p5.jpg", "../images/products/p6.jpg"],
    description: "Chiếc áo polo luôn giữ form dáng hoàn hảo, không lo nhăn nhàu, giúp bạn tự tin tỏa sáng trong mọi hoàn cảnh.",
    variants: { color: ["Trắng", "Kem", "Xám"], size: ["S", "M", "L", "XL"] },
    stock: 10,
    featured: false
  },
  {
    id: 4,
    name: "Áo thun Sweater",
    price: 350000,
    category: "Áo thun",
    images: ["../images/products/s1.jpg", "../images/products/s2.jpg", "../images/products/s3.jpg", "../images/products/s4.jpg", "../images/products/s5.jpg", "../images/products/s6.jpg"],
    description: "Mang đến cảm giác thoải mái suốt cả ngày. Thấm hút mồ hôi tốt, đặc biệt phù hợp với khí hậu nhiệt đới.",
    variants: { color: ["Xám ghi", "Xám chì", "Trắng"], size: ["M", "L", "XL"] },
    stock: 18,
    featured: false
  },
  {
    id: 5,
    name: "Áo Khoác Parka",
    price: 420000,
    category: "Áo khoác",
    images: ["../images/products/1.jpg", "../images/products/2.jpg", "../images/products/3.jpg", "../images/products/4.jpg"],
    description: "Áo khoác có nón dáng rộng. Mềm mại, thoáng mát, thấm hút mồ hôi tốt, co giãn và đàn hồi cao.",
    variants: { color: ["Đen", "Nâu"], size: ["S", "M", "L", "XL"] },
    stock: 12,
    featured: false
  },
  {
    id: 6,
    name: "Áo Khoác Bomber",
    price: 460000,
    category: "Áo khoác",
    images: ["../images/products/11.jpg", "../images/products/12.jpg", "../images/products/13.jpg", "../images/products/14.jpg"],
    description: "Áo khoác không nón dáng rộng. Kiểu dáng trẻ trung, năng động, dễ phối với nhiều kiểu áo trong.",
    variants: { color: ["Trắng", "Đen"], size: ["S", "M", "L", "XL"] },
    stock: 9,
    featured: true
  },
  {
    id: 7,
    name: "Áo Sơ Mi Tay Ngắn",
    price: 300000,
    category: "Áo sơ mi",
    images: ["../images/products/mn1.jpg", "../images/products/mn2.jpg", "../images/products/mn3.jpg", "../images/products/mn4.jpg", "../images/products/mn5.jpg", "../images/products/mn6.jpg", "../images/products/mn7.jpg", "../images/products/mn8.jpg"],
    description: "Áo sơ mi cổ bẻ tay ngắn. Form dáng oversized giúp bạn tự do vận động, không cảm thấy gò bó.",
    variants: { color: ["Kem", "Trắng", "Đen", "Xám"], size: ["S", "M", "L", "XL"] },
    stock: 25,
    featured: true
  },
  {
    id: 8,
    name: "Quần Short Kaki",
    price: 320000,
    category: "Quần short",
    images: ["../images/products/sk1.jpg", "../images/products/sk2.jpg", "../images/products/sk3.jpg", "../images/products/sk4.jpg", "../images/products/sk5.jpg", "../images/products/sk6.jpg"],
    description: "Thiết kế ống rộng chiều dài vừa phải, chất liệu kaki cao cấp giúp quần giữ màu tốt.",
    variants: { color: ["Be", "Đen", "Xám"], size: ["S", "M", "L", "XL"] },
    stock: 30,
    featured: false
  },
  {
    id: 9,
    name: "Quần Short Thun",
    price: 320000,
    category: "Quần short",
    images: ["../images/products/st1.jpg", "../images/products/st2.jpg", "../images/products/st3.jpg", "../images/products/st4.jpg", "../images/products/st5.jpg", "../images/products/st6.jpg", "../images/products/st7.jpg", "../images/products/st8.jpg"],
    description: "Quần Short lưng thun dáng rộng trên gối. Polyester giúp quần có độ co giãn tốt.",
    variants: { color: ["Đen", "Xám ghi", "Xám chì", "Trắng"], size: ["S", "M", "L", "XL"] },
    stock: 14,
    featured: false
  },
  {
    id: 10,
    name: "Quần Chinos Kaki",
    price: 450000,
    category: "Quần dài",
    images: ["../images/products/dk1.jpg", "../images/products/dk2.jpg", "../images/products/dk3.jpg", "../images/products/dk4.jpg"],
    description: "Quần Chinos ống đứng, dáng suông thoải mái, phù hợp với nhiều dáng người.",
    variants: { color: ["Be", "Đen"], size: ["29", "30", "31", "32", "33"] },
    stock: 40,
    featured: true
  },
  {
    id: 11,
    name: "Quần Dù Cargo",
    price: 450000,
    category: "Quần dài",
    images: ["../images/products/dd1.jpg", "../images/products/dd2.jpg", "../images/products/dd3.jpg", "../images/products/dd4.jpg"],
    description: "Quần Cargo với thiết kế thông minh đường may gấp ở đầu gối, hệ thống túi hộp đa dạng.",
    variants: { color: ["Đen", "Nâu"], size: ["29", "30", "31", "32", "33"] },
    stock: 22,
    featured: false
  },
  {
    id: 12,
    name: "Quần Jogger",
    price: 450000,
    category: "Quần dài",
    images: ["../images/products/j1.jpg", "../images/products/j2.jpg", "../images/products/j3.jpg", "../images/products/j4.jpg"],
    description: "Quần dài lưng thun ống ôm. Độ co giãn của vải giúp quần ôm sát nhưng không gây cảm giác bó chặt.",
    variants: { color: ["Xám chì", "Đen"], size: ["M", "L", "XL"] },
    stock: 16,
    featured: false
  }
];

// ===== DỮ LIỆU MÓN ĂN =====
const foods = [
  {
    id: 1, name: "Cơm Trộn Hàn Quốc", cat: "com", price: 35000, rating: 4.8, time: "25–30 phút",
    img: "https://mms.img.susercontent.com/vn-11134259-7ras8-mbj5m0mesy84a8@resize_ss640x400!@crop_w640_h400_cT",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Cơm trộn đa dạng topping phủ sốt cay đặc trưng Hàn Quốc, thơm ngon, đậm đà. Kèm kim chi và salad rau xanh tươi mát.",
    ingredients: ["🍚 Cơm trắng dẻo", "Cà rốt", "🌶️ Sốt cay Hàn Quốc", "🥬 Kim chi", "Thịt lợn", "Nấm hương"]
  },
  {
    id: 2, name: "Cơm Tấm Sườn Bì Chả", cat: "com", price: 40000, rating: 4.7, time: "20–25 phút",
    img: "https://i1-giadinh.vnecdn.net/2024/03/07/7Honthinthnhphm1-1709800144-8583-1709800424.jpg?w=0&h=0&q=100&dpr=2&fit=crop&s=yflkT1zyARjnO_PPyQYBoA",
    tag: "", tagLabel: "",
    desc: "Cơm tấm Nam Bộ truyền thống với sườn nướng thơm lừng, bì heo giòn dai, chả trứng mềm mịn. Chan nước mắm chua ngọt đậm vị.",
    ingredients: ["🍚 Cơm tấm", "🥩 Sườn nướng", "🐷 Bì heo", "🥚 Chả trứng", "🫙 Nước mắm chua ngọt"]
  },
  {
    id: 3, name: "Cơm Chiên Dương Châu", cat: "com", price: 30000, rating: 4.5, time: "15–20 phút",
    img: "https://cdn2.fptshop.com.vn/unsafe/1920x0/filters:format(webp):quality(75)/com_chien_duong_chau_bao_nhieu_calo_1_9529891645.jpg",
    tag: "", tagLabel: "",
    desc: "Cơm chiên kiểu Dương Châu với tôm, trứng, xúc xích và rau củ. Hạt cơm tơi, thơm mùi dầu hào đặc trưng.",
    ingredients: ["🍚 Cơm nguội", "🍤 Tôm tươi", "🥚 Trứng gà", "🌽 Ngô ngọt", "🥕 Cà rốt"]
  },
  {
    id: 4, name: "Mì Xào Hải Sản", cat: "mi", price: 38000, rating: 4.6, time: "20–25 phút",
    img: "https://i1-giadinh.vnecdn.net/2023/03/22/Thnhphm1-1679473321-9517-1679473358.jpg?w=0&h=0&q=100&dpr=2&fit=crop&s=ZxdNQwIXmv_h0zvc40VVhw",
    tag: "", tagLabel: "",
    desc: "Mì egg noodle xào với hải sản tươi gồm tôm, mực, nghêu. Sốt oyster đậm đà, rau cải xanh giòn.",
    ingredients: ["🍜 Mì trứng", "🦐 Tôm sú", "🦑 Mực tươi", "🐚 Nghêu", "🫙 Sốt hào"]
  },
  {
    id: 5, name: "Phở Bò Tái Nạm", cat: "mi", price: 45000, rating: 4.9, time: "25–35 phút",
    img: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=600&h=400&fit=crop",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Phở bò Hà Nội truyền thống, nước dùng ninh xương bò 12 tiếng, thơm hồi quế. Thịt bò tái mềm, nạm giòn sần sật.",
    ingredients: ["🍜 Bánh phở", "🥩 Thịt bò tái", "🥩 Nạm bò", "🌿 Hành ngò", "🌶️ Ớt tươi"]
  },
  {
    id: 6, name: "Bún Gạo Lứt Trộn", cat: "healthy", price: 40000, rating: 4.7, time: "20–30 phút",
    img: "https://helenrecipes.com/wp-content/uploads/2021/03/9.jpg",
    tag: "", tagLabel: "",
    desc: "Bún bò Huế đặc sản miền Trung, nước dùng cay nồng sả ớt, chả cua thơm béo, giò heo mềm nhừ.",
    ingredients: ["🍜 Bún tươi", "🥩 Bắp bò", "🦴 Giò heo", "🦀 Chả cua", "🌿 Rau thơm Huế"]
  },
  {
    id: 7, name: "Trà Sữa Truyền Thống", cat: "trasua", price: 25000, rating: 4.7, time: "10–15 phút",
    img: "https://cdn.tgdd.vn/Files/2021/08/10/1374160/hoc-cach-pha-tra-sua-o-long-dai-loan-thom-ngon-chuan-vi-ai-cung-me-202108100039248020.jpg",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Trà sữa truyền thống pha từ trà Oolong thượng hạng, sữa tươi béo ngậy, trân châu đen dẻo dai. Điều chỉnh độ ngọt theo sở thích.",
    ingredients: ["🍵 Trà Oolong", "🥛 Sữa tươi", "🫧 Trân châu đen", "🧊 Đá viên", "🍯 Đường nâu"]
  },
  {
    id: 8, name: "Trà Sữa Kem Cheese", cat: "trasua", price: 35000, rating: 4.8, time: "10–15 phút",
    img: "https://thucpham.com/wp-content/uploads/2021/04/tra-oolong-kem-cheese-1.jpg",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Trà xanh Matcha hoặc trà đen kết hợp lớp kem cheese béo mịn phủ trên, tạo nên sự hòa quyện độc đáo giữa đắng nhẹ và mặn béo.",
    ingredients: ["🍵 Trà đen/matcha", "🧀 Kem cheese tươi", "🥛 Sữa tươi", "🫧 Trân châu", "🍯 Siro caramel"]
  },
  {
    id: 9, name: "Trà Đào Cam Sả", cat: "trasua", price: 28000, rating: 4.6, time: "10–15 phút",
    img: "https://banhmilonghoi.vn/wp-content/uploads/2022/01/tra-cam-sa.png",
    tag: "", tagLabel: "",
    desc: "Thức uống thanh mát từ đào tươi, cam vắt và sả thơm. Vị ngọt chua tự nhiên, mùi sả dịu nhẹ, giải nhiệt tuyệt vời.",
    ingredients: ["🍑 Đào tươi", "🍊 Cam tươi", "🌿 Sả cây", "🍵 Trà xanh", "🧊 Đá tươi"]
  },
  {
    id: 10, name: "Tokbokki Phô Mai", cat: "anvat", price: 45000, rating: 4.9, time: "20–25 phút",
    img: "https://cdn.nguyenkimmall.com/images/detailed/743/cach-lam-tokbokki-pho-mai-chuan-vi-han-quoc-1.jpg",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Bánh gạo Hàn Quốc sốt cay ngọt đặc trưng, phủ phô mai mozzarella kéo sợi. Ăn kèm chả cá và hành lá.",
    ingredients: ["🍢 Bánh gạo", "🧀 Phô mai mozzarella", "🌶️ Sốt gochujang", "🐟 Chả cá eomuk", "🌿 Hành lá"]
  },
  {
    id: 11, name: "Khoai Tây Chiên Giòn", cat: "anvat", price: 20000, rating: 4.4, time: "10–15 phút",
    img: "https://i-giadinh.vnecdn.net/2025/04/27/Khoai-tay-chien-6-vnexpress-17-2858-1514-1745744819.jpg",
    tag: "", tagLabel: "",
    desc: "Khoai tây cắt sợi to chiên vàng giòn rụm, rắc muối phô mai thơm lừng. Ăn kèm tương cà và mayo.",
    ingredients: ["🥔 Khoai tây Úc", "🧂 Muối phô mai", "🫙 Tương cà", "🥚 Sốt mayo", "🌿 Parsley"]
  },
  {
    id: 12, name: "Bánh Tráng Trộn", cat: "anvat", price: 18000, rating: 4.5, time: "10–15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMarJNGet-IWpRQCCW83Qymyag5Y4UEIixUA&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Bánh tráng nướng bẻ nhỏ trộn với xoài xanh, tắc, sa tế, mỡ hành và trứng cút. Đặc sản vỉa hè Sài Gòn siêu nghiện.",
    ingredients: ["🫓 Bánh tráng nướng", "🥭 Xoài xanh", "🥚 Trứng cút", "🌶️ Sa tế", "🧅 Mỡ hành"]
  },
  {
    id: 13, name: "Salad Gà Caesar", cat: "healthy", price: 55000, rating: 4.7, time: "15–20 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLIR4x_3d38JDIl5deJqGiIjK7_ltdsuEzQg&s",
    tag: "", tagLabel: "",
    desc: "Salad Caesar chuẩn vị với ức gà nướng mềm, rau romaine tươi xanh, bánh mì nướng giòn và sốt Caesar đặc trưng.",
    ingredients: ["🥗 Rau Romaine", "🍗 Ức gà nướng", "🧀 Phô mai Parmesan", "🍞 Bánh mì crouton", "🫙 Sốt Caesar"]
  },
  {
    id: 14, name: "Smoothie Bơ Xoài", cat: "healthy", price: 40000, rating: 4.8, time: "10–15 phút",
    img: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=600&h=400&fit=crop",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Sinh tố bơ xoài xay mịn với sữa tươi không đường, béo ngậy tự nhiên, giàu vitamin E và chất xơ. Không thêm đường.",
    ingredients: ["🥑 Bơ Đắk Lắk", "🥭 Xoài cát Hòa Lộc", "🥛 Sữa tươi", "🍦 Kem vanilla", "🧊 Đá xay"]
  },
  {
    id: 15, name: "Cháo Yến Mạch", cat: "healthy", price: 30000, rating: 4.5, time: "15–20 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhfONLH1jp_PGssGQKprlooSD2NNScgP15QA&s",
    tag: "", tagLabel: "",
    desc: "Cháo yến mạch nấu sữa thơm béo, topping hạt chia, granola giòn, chuối và mật ong. Bữa sáng lành mạnh cho người bận rộn.",
    ingredients: ["🌾 Yến mạch", "🥛 Sữa hạnh nhân", "🍌 Chuối", "🍯 Mật ong", "🫐 Việt quất"]
  },
  {
    id: 16, name: "Bún Đậu Mắm Tôm", cat: "mi", price: 55000, rating: 4.4, time: "25-35 phút",
    img: "https://i-giadinh.vnecdn.net/2025/05/16/Bun-dau-mam-tom-6-vnexpress-17-9082-8722-1747388531.jpg",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Bún đậu mắm tôm truyền thống với nước dùng đậm đà, đậu hũ chiên giòn, thịt heo nướng và rau sống. Món ăn dân dã nhưng đậm đà hương vị.",
    ingredients: ["🍜 Bún", "🥜 Đậu hũ chiên", "🐟 Mắm tôm", "🍖 Thịt heo luộc", "Nem rán", "Dồi", "Chả cốm", "🥬 Rau sống"]
  },
  {
    id: 17, name: "Cơm Gà Xối Mỡ", cat: "com", price: 45000, rating: 4.6, time: "20-30 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrP-Enbk7iO1uZhPZcQuBmFTFDtViLNWl2Ew&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Cơm gà xối mỡ với thịt gà nướng mềm, rau sống và nước dùng đậm đà. Món ăn đậm chất dân dã nhưng rất ngon miệng.",
    ingredients: ["🍚 Cơm trắng", "🍗 Gà xối mỡ", "🥬 Rau sống", "🫒 Dầu mè", "🌶️ Ớt"]
  },
  {
    id: 18, name: "Mì Quảng", cat: "mi", price: 40000, rating: 4.5, time: "20-30 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuZuPG6KF2x8599JMNM0wxl4KoQg1YWSyoOA&s",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Mì Quảng là món mì nổi tiếng của vùng Quảng Nam, với nước dùng đậm đà, thịt gà nướng, và rau sống. Món ăn đậm chất dân dã nhưng rất ngon miệng.",
    ingredients: ["🍜 Mì Quảng", "🍗 Gà nướng", "🥬 Rau sống", "🫒 Dầu mè", "🌶️ Ớt"]
  },
  {
    id: 19, name: "Bánh Mì Thịt Nướng", cat: "anvat", price: 30000, rating: 4.7, time: "15-20 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2TWAg_8xqZuj13jScS40tu3pSkjSn_4gBRA&s",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Bánh mì thịt nướng với thịt nướng mềm, rau sống và nước sốt đặc trưng. Món ăn dân dã nhưng rất ngon miệng.",
    ingredients: ["🍞 Bánh mì", "🍖 Thịt nướng", "🥬 Rau sống", "🫒 Dầu mè", "🌶️ Ớt"]
  },
  {
    id: 20, name: "Trà Sữa Trân Châu Đường Đen", cat: "trasua", price: 35000, rating: 4.8, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF2SuNHQ7iuYXmSBaw1drHRNfeKhbOnEZjXw&s",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Trà sữa trân châu đường đen với trà sữa thơm béo, trân châu giòn và đường đen đậm đà. Món uống giải khát lý tưởng cho những ngày hè oi nóng.",
    ingredients: ["🍵 Trà sữa", "🍡 Trân châu", "🍯 Đường đen", "🥛 Sữa tươi", "🧊 Đá xay"]
  },
  {
    id: 21, name: "Bánh Tráng Nướng", cat: "anvat", price: 20000, rating: 4.6, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6LTcMSmutgojk6lI3Jmxc8SI5rfXSYaYGQ&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Bánh tráng nướng với lớp bánh giòn tan, phủ sốt đặc trưng, trứng cút và hành lá. Món ăn vặt phổ biến và được yêu thích tại Việt Nam.",
    ingredients: ["🫓 Bánh tráng", "🍳 Trứng cút", "🧅 Hành lá", "🌶️ Sốt đặc trưng", "🧀 Phô mai"]
  },
  {
    id: 22, name: "Cháo Gà Hạt Sen", cat: "healthy", price: 35000, rating: 4.7, time: "20-30 phút",
    img: "https://file.hstatic.net/200000700229/article/chao-ga-hat-sen-dau-xanh-1_01c7952017f44e74848332b134f95487.jpg",
    tag: "", tagLabel: "",
    desc: "Cháo gà hạt sen với nước dùng thơm ngon, thịt gà mềm và hạt sen bùi bùi. Món ăn bổ dưỡng, thích hợp cho mọi lứa tuổi.",
    ingredients: ["🍚 Gạo tẻ", "🍗 Thịt gà", "🌰 Hạt sen", "🧅 Hành tím", "🌿 Ngò gai"]
  },
  {
    id: 23, name: "Sinh Tố Bơ", cat: "healthy", price: 30000, rating: 4.8, time: "10-15 phút",
    img: "https://cookbeo.com/media/2021/06/sinh-to-bo/sinh-to-bo.jpg",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Sinh tố bơ với bơ tươi, sữa tươi và đường. Món uống bổ dưỡng, thơm ngon và rất dễ uống.",
    ingredients: ["🥑 Bơ", "🥛 Sữa tươi", "🍯 Đường", "🧊 Đá xay"]
  },
  {
    id: 24, name: "Mì Cay Hàn Quốc", cat: "mi", price: 40000, rating: 4.9, time: "20-30 phút",
    img: "https://cdn.eva.vn/upload/3-2020/images/2020-08-06/2-cach-lam-mi-cay-han-quoc-tai-nha-ngon-nhu-ngoai-hang-m--n-m---cay-h---i-s---n-1596697335-152-width600height489.jpg",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Mì cay Hàn Quốc với nước dùng cay nồng, thịt bò mềm và rau sống. Món ăn đậm chất dân dã nhưng rất ngon miệng.",
    ingredients: ["🍜 Mì cay", "🥩 Thịt bò", "🥬 Rau sống", "🫒 Dầu mè", "🌶️ Ớt"]
  },
  {
    id: 25, name: "Matcha Latte", cat: "trasua", price: 45000, rating: 4.6, time: "20-30 phút",
    img: "https://hunufa.vn/wp-content/uploads/2025/03/cach-lam-matcha-latte-da-2-tang-thom-ngon-don-gian-4.webp",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Matcha Latte với trà matcha thơm ngon, sữa tươi và đường. Món uống bổ dưỡng, thơm ngon và rất dễ uống.",
    ingredients: [" Matcha", "🥛 Sữa tươi", "🍯 Đường", "🧊 Đá xay"]
  },
  {
    id: 26, name: "Bánh Flan Caramel", cat: "anvat", price: 25000, rating: 4.7, time: "10-15 phút",
    img: "https://www.huongnghiepaau.com/wp-content/uploads/2019/04/cach-lam-banh-flan-pho-mai.jpg",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Bánh flan caramel với lớp flan mềm mịn, phủ lớp caramel thơm lừng. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍰 Bánh flan", "🍯 Caramel", "🥛 Sữa tươi", "🥚 Trứng", "🧊 Đá xay"]
  },
  {
    id: 27, name: "Coco Matcha", cat: "trasua", price: 65000, rating: 4.9, time: "20-30 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwEfghgtLvcOx2wZrZdJ1OdEZzABUXE39BAw&s",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Coco Matcha với trà matcha thơm ngon, sữa tươi và đường. Món uống bổ dưỡng, thơm ngon và rất dễ uống.",
    ingredients: ["🥥 Coco", " Matcha",  "🍯 Đường", "🧊 Đá xay"]
  },
  {
    id: 28, name: "Bánh Bao Kim Sa", cat: "anvat", price: 30000, rating: 4.8, time: "15-20 phút",
    img: "https://www.huongnghiepaau.com/wp-content/uploads/2023/04/cong-thuc-banh-bao-kim-sa.jpg",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Bánh bao kim sa với lớp bao mềm mịn, nhân thịt nướng thơm lừng và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍞 Bánh bao", "🥩 Thịt nướng", "🥬 Rau sống", "🌶️ Ớt", "🍯 Đường"]
  },
  {
    id: 29, name: "Bánh Xèo", cat: "anvat", price: 40000, rating: 4.7, time: "20-30 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdE3z7C_sRC3sFXfoh115MMzeqIqShxoh78g&s",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Bánh xèo với lớp vỏ giòn rụm, nhân thịt và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🥞 Bánh xèo", "🥩 Thịt", "🥬 Rau sống", "🌶️ Ớt", "🍯 Đường"]
  },
  {
    id: 30, name: "Cháo Sườn", cat: "com", price: 35000, rating: 4.6, time: "20-30 phút",
    img: "https://static.vinwonders.com/production/chao-suon-ha-noi-9.jpg",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Cháo sườn với sườn nướng mềm mọng, cháo nhừ mịn và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🥣 Cháo", "🍖 Sườn", "🥬 Rau sống", "🌶️ Ớt", "🍯 Đường"]
  },
  {
    id: 31, name: "Bánh Cuốn", cat: "com", price: 30000, rating: 4.5, time: "20-30 phút",
    img: "https://daylambanh.edu.vn/wp-content/uploads/2019/08/banh-cuon-nong-hoi-cho-bua-sang-600x400.jpg",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Bánh cuốn với lớp vỏ mềm mịn, nhân thịt và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍞 Bánh cuốn", "🥩 Thịt", "🥬 Rau sống", "🌶️ Ớt", "🍯 Đường"]
  },
  {
    id: 32, name: "Bún Thịt Nướng", cat: "mi", price: 40000, rating: 4.7, time: "20-30 phút",
    img: "https://www.cet.edu.vn/wp-content/uploads/2018/03/bun-thit-nuong-kieu-mien-nam.jpg",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Bún thịt nướng với bún mềm, thịt nướng thơm lừng và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍜 Bún", "🥩 Thịt nướng", "🥬 Rau sống", "🌶️ Ớt", "🍯 Đường"]
  },
  {
    id: 33, name: "Olong Nhài Sữa", cat: "trasua", price: 45000, rating: 4.6, time: "20-30 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3hvsL5bHIV9Jw41rZcNAkzRazR23wSX6T0A&s",
    tag: "hot", tagLabel: "🔥 Hot",
    desc: "Olong Nhài Sữa với trà nhài thơm ngon, sữa tươi và đường. Món uống bổ dưỡng, thơm ngon và rất dễ uống.",
    ingredients: [" Olong Nhài", " Sữa tươi", "🍯 Đường", "🧊 Đá xay"]
  },
  {
    id: 34, name: "Bánh Gối", cat: "anvat", price: 25000, rating: 4.7, time: "15-20 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxAW6EFTtIcQbl2IuTm7x4eKvGEMsUSgiFxw&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Bánh gối với lớp vỏ giòn rụm, nhân thịt nướng thơm lừng và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍞 Bánh gối", "🥩 Thịt nướng", "🥬 Rau sống", "🌶️ Ớt", "🍯 Đường"]
  },
  {
    id: 35, name: "Bánh Tráng Cuốn Thịt Heo", cat: "anvat", price: 90000, rating: 4.8, time: "20-30 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnVYV5NEHXePOjCyFh12Z7ff0V1i2WAgfsXg&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Bánh tráng cuốn thịt heo với lớp tráng mềm mịn, nhân thịt heo nướng thơm lừng và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍞 Bánh tráng", "🥩 Thịt heo", "🥬 Rau sống", "🌶️ Ớt", "🍯 Đường"]
  },
  {
    id: 36, name: "Bánh Tráng Nướng Mỡ Hành", cat: "anvat", price: 30000, rating: 4.6, time: "10-15 phút",
    img: "https://static.vinwonders.com/production/banh-trang-nuong-phan-rang-10.jpg",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Bánh tráng nướng mỡ hành với lớp tráng giòn rụm, nhân mỡ hành thơm lừng và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍞 Bánh tráng", " Mỡ hành", "🥬 Rau sống", "🌶️ Ớt", "🍯 Đường"]
  },
  {
    id: 37, name: "Bánh Tráng Nướng Phô Mai", cat: "anvat", price: 35000, rating: 4.7, time: "10-15 phút",
    img: "https://thanhnien.mediacdn.vn/Uploaded/2014/saigonamthuc.thanhnien.com.vn/Pictures20139/Tan_Nhan/BanhtrangnuongCaothang4.jpg",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Bánh tráng nướng phô mai với lớp tráng giòn rụm, nhân phô mai thơm lừng và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍞 Bánh tráng", " Phô mai", "🥬 Rau sống", "🌶️ Ớt", "🍯 Đường"]
  },
  {
    id: 38, name: "Bún Bò Huế Đầy Đủ", cat: "mi", price: 70000, rating: 4.8, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiH1CITtiruouhiFiBP8y0mHZB_SFdNb6Fag&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Bún bò Huế với sợi bún mềm, thịt bò nướng thơm lừng và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍜 Bún", "🥩 Thịt bò", "🥬 Rau ăn kèm", "🌶️ Ớt", "Mọc cua", "Móng giò", "Huyết bò", "Giò tai",]
  },
  {
    id: 39, name: "Bún Bò Huế Đầy Đủ Không Móng", cat: "mi", price:70000, rating: 4.9, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3Cw8AbYj51tZBiO79qnuMfyv2plDmg3RPBg&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Phở bò đặc biệt với sợi phở mềm, nước dùng thơm ngon và thịt bò nướng thơm lừng. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍜 Phở", "🥩 Thịt bò", "🥬 Rau ăn kèm", "🌶️ Ớt", "Bò viên", "Gân bò", "Nạm bò", "Trứng tái"]
  },
  {
    id: 40, name: "Bún Chả Hà Nội", cat: "mi", price: 45000, rating: 4.4, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4FLvnGIXP9QJZTJ02Mo8DCTw8g5XDcenjlA&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Bún chả Hà Nội với sợi bún mềm, thịt chả nướng thơm lừng và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍜 Bún", "🥩 Thịt nướng", "🥬 Rau ăn kèm", "🌶️ Ớt tỏi", "Chả băm", "Chả miếng", "Chả lá lốt", "Đu đủ", "Nước mắm chấm"]
  },
  {
    id: 41, name: "Bún Chả Băm", cat: "mi", price: 55000, rating: 4.5, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGlHv-kPeS9vaVVKcxcc7J1YuSj7wmONTDDg&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Bún Chả Băm với sợi bún mềm, nước dùng thơm ngon và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍜 Bún", "🥬 Rau ăn kèm", "🌶️ Ớt tỏi", "Chả băm", "Chả lá lốt", "Đu đủ", "Nước mắm chay"]
  },
  {
    id: 42, name: "Bún Chả Miếng", cat: "mi", price: 55000, rating: 4.6, time: "10-15 phút",
    img: "https://imgs.vietnamnet.vn/Images/vnn/2014/07/30/15/20140730155921-bun.jpg?width=0&s=pMq40oIj1XxxIVyPM0DRvw",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Bún Chả Miếng với sợi bún mềm, nước dùng thơm ngon và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍜 Bún", "🥬 Rau ăn kèm", "🌶️ Ớt tỏi", "Chả miếng", "Chả lá lốt", "Đu đủ", "Nước mắm chay"]
  },
  {
    id: 43, name: "Bún Chả Chan", cat: "mi", price: 55000, rating: 4.7, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXfxQAtHxeV5ecZzUyRC1citUX5-Wr2vPDAw&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Bún Chả Chan với sợi bún mềm, nước dùng thơm ngon và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["🍜 Bún", "🥬 Rau ăn kèm", "🌶️ Ớt tỏi", "Chả lá lốt", "Chả băm", "Chả miếng", "Đu đủ", "Nước mắm chay"]
  },
  {
    id: 44, name: "Cơm Thố Xá Xíu", cat: "com", price: 75000, rating: 4.8, time: "10-15 phút",
    img: "https://comthoanhnguyen.com.vn/thumbs/400x400x1/upload/product/xiu-9449.png",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Cơm thố xá xíu với sợi cơm tơi mềm, nước canh thơm ngon và kim chi. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["Cơm xá xíu", "Canh cải/canh củ tùy chỉnh theo ngày", "Kim chi muối"]
  },
  {
    id: 45, name: "Cơm Thố Gà Nướng", cat: "com", price: 71000, rating: 4.9, time: "10-15 phút",
    img: "https://comthoanhnguyen.com.vn/thumbs/600x600x1/upload/product/ga-8894.png",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Cơm thố gà nướng với sợi cơm tơi mềm, nước canh thơm ngon và kim chi. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["Cơm gà nướng", "Canh cải/canh củ tùy chỉnh theo ngày", "Kim chi muối"]
  },
  {
    id: 46, name: "Cơm Thố Bò Lúc Lắc", cat: "com", price: 80000, rating: 4.9, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAb6OD2-QoDvgDJEMX2M_V2iei7hFbamGXsg&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Cơm thố bò lúc lắc với sợi cơm tơi mềm, nước canh thơm ngon và kim chi. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["Cơm bò lúc lắc", "Canh cải/canh củ tùy chỉnh theo ngày", "Kim chi muối"]
  },
  {
    id: 47, name: "Cơm Thố Sườn Nướng", cat: "com", price: 75000, rating: 4.8, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvUP-cLvJpELVpsXKDM-NF-EhJd2tX5YJSow&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Cơm thố sườn nướng với sợi cơm tơi mềm, nước canh thơm ngon và kim chi. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["Cơm sườn nướng", "Canh cải/canh củ tùy chỉnh theo ngày", "Kim chi muối"]
  },
  {
    id: 48, name: "Cơm Sườn Cay Đặc Biệt", cat: "com", price: 75000, rating: 4.8, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt84vA3k_9LVFRXkzEs8dy1ML0dW9TSvOCJw&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Cơm thố sườn cay đặc biệt với sợi cơm tơi mềm, nước canh thơm ngon và kim chi. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["250g Cơm", "Sườn cay mềm đẫm vị 3 miếng", "1 quả trứng", "3 miếng lạp xưởng", "70g cải thẻo muối chua ngọt"]
  },
  {
    id: 49, name: "Nem Nướng Nha Trang", cat: "anvat", price: 40000, rating: 4.8, time: "10-15 phút",
    img: "https://mms.img.susercontent.com/vn-11134513-7r98o-lsvdf7x1l4t5b1@resize_ss1242x600!@crop_w1242_h600_cT",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Nem nướng Nha Trang với nem thơm đậm đà, nước chấm thơm ngon và rau sống. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["Nem nướng", "Ram giòn", "Bánh đa cuốn", "Nước chấm", "Rau sống"]
  },
  {
    id: 50, name: "Cơm Cà Ri Thịt Heo Chiên Xù", cat: "com", price: 80000, rating: 4.8, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnXv2b8conow5CpVLc3TjYc6bUbgh2SVxZrQ&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Cơm cà ri thịt heo chiên xù với cơm nóng, sốt cà ri nhật đậm đà. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["250g Cơm", "Thịt heo chiên xù", "Dưa chuột và bắp cải muối"]
  },
  {
    id: 51, name: "Cơm Cà Ri Gà Giòn ", cat: "com", price: 69000, rating: 4.8, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGOi4i-3HHCx4Em8mnRFMsdiX8nehcuPR_5w&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Cơm đùi gà chiên thơm mềm với cơm nóng, thịt gà xối mỡ thơm lừng. Món ăn vặt hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["250g Cơm", "Gà chiên thơm mềm", "Khoai tây nghiền"]
  },
  {
    id: 52, name: "Trà Sữa Khoai Môn Tươi", cat: "trasua", price: 75000, rating: 4.9, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKv8Qu_UFOXSrZqr3r-Wcop5kzmQ0eR1C-1A&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Vị trà sữa thanh béo kết hợp với khoai môn tươi sánh mịn, trân châu dai mềm nhai vui miệng. Món uống hấp dẫn và được yêu thích bởi nhiều người.",
    ingredients: ["Trà sữa khoai môn", "Khoai môn tươi nghiền", "Trân châu", "Sữa tươi", "Đường"]
  },
  {
    id: 53, name: "Trà Sữa Chân Trâu Hoàng Kim", cat: "trasua", price: 55000, rating: 4.9, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAfCDHp9XwFcQW5tEf-vR1qtjxWZq1uSpjzQ&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Vị dai dẻo của chân trâu hoàng kim là điểm nhấn giúp món trở nên đặc biệt hơn.",
    ingredients: ["Trân châu hoàng kim", "Sữa tươi", "Đường"]
  },
  {
    id: 54, name: "Trà Ổi Hồng", cat: "trasua", price: 55000, rating: 4.9, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKdXtnoDApsMFa5hEqatUA-Sz1eikDffhtWw&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Những miếng ổi hồng được xắt hạt lựu đắm chìm trong hương vị tươi mát của trà tạo nên hương vị ngọt thanh dễ chịu.",
    ingredients: ["Trà xanh nhài", "Ổi hồng cắt hạt lựu", "Đường"]
  },
  {
    id: 55, name: "Trà Lê Hoa Anh Đào", cat: "trasua", price: 65000, rating: 4.9, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTam4DjInP26wGcTQ0guLgSGOQGcR6GWZlOfg&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Vị lê ngọt thanh hòa cùng hương hoa anh đào thoảng nhẹ trên nền trà xanh nhài êm dịu.",
    ingredients: ["Trà xanh nhài", "Lê tươi cắt lát", "Hoa anh đào", "Hạt nổ củ năng", "Đường"]
  },
  {
    id: 56, name: "Nước Ép Dưa Hấu", cat: "trasua", price: 38000, rating: 4.9, time: "10-15 phút",
    img: "https://www.cet.edu.vn/wp-content/uploads/2020/06/cach-lam-nuoc-ep-dua-hau.jpg",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Nước ép dưa hấu tươi ngon, thanh mát, là lựa chọn lý tưởng cho những ngày hè oi nóng.",
    ingredients: ["Dưa hấu tươi", "Đường"]
  },
  {
    id: 57, name: "Nước Ép Cam Dứa", cat: "trasua", price: 40000, rating: 4.9, time: "10-15 phút",
    img: "https://cdn2.fptshop.com.vn/unsafe/1920x0/filters:format(webp):quality(75)/nuoc_ep_cam_dua_9_3c1e453889.jpg",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Nước ép cam hòa quyện cùng vị chua nhẹ của dứa tạo nên thức uống bổ dưỡng và thơm ngon.",
    ingredients: ["Cam tươi", "Dứa tươi", "Đường"]
  },
  {
    id: 58, name: "Nước Ép Táo Lê", cat: "trasua", price: 40000, rating: 4.9, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxw2gyrwa0iRJyMHpNUbnmGq30DMhNCFxgzA&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Táo và lê tạo nên thức uống bổ dưỡng, giàu vitamin và khoáng chất.",
    ingredients: ["Lê tươi", "Táo tươi", "Đường"]
  },
  {
    id: 59, name: "Kombucha Chanh", cat: "healthy", price: 35000, rating: 4.9, time: "10-15 phút",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyyyblIqxpUkHhG6r99grsUa8uMMGExm8pug&s",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Nước uống Kombucha chanh ít calo thích hợp cho người muốn duy trì vóc dáng và sức khỏe.",
    ingredients: ["Kombucha Chanh"]
  },
  {
    id: 60, name: "Kombucha Dâu Tằm", cat: "healthy", price: 35000, rating: 4.9, time: "10-15 phút",
    img: "https://1000m.vn/wp-content/uploads/2024/05/Kombucha-Dau-Tam1.jpg",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Nước uống Kombucha dâu ít calo thích hợp cho người muốn duy trì vóc dáng và sức khỏe.",
    ingredients: ["Kombucha Dâu Tằm"]
  },
  {
    id: 61, name: "Acai Bowl", cat: "healthy", price: 130000, rating: 4.3, time: "10-15 phút",
    img: "https://static01.nyt.com/images/2023/12/20/multimedia/ND-Acai-Bowl-wbkv/ND-Acai-Bowl-wbkv-threeByTwoLargeAt2X.jpg",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Món sinh tố đặc kiểu Brazil làm từ quả acai nghiền đông lạnh, phủ trái cây, granola và các loại hạt.",
    ingredients: ["Granola", "Hạt hạnh nhân", "Chuối", "Việt quất", "Dâu tây", "Mật ong"]
  },
  {
    id: 62, name: "Smoothie Dâu Chuối", cat: "healthy", price: 60000, rating: 4.7, time: "10-15 phút",
    img: "https://namas.vn/wp-content/uploads/2021/12/cach-lam-sinh-to-dau-chuoi-3.jpg",
    tag: "new", tagLabel: "✨ Mới",
    desc: "Sinh tố bơ mịn màng, béo ngậy, bổ dưỡng và rất dễ uống.",
    ingredients: ["Dâu tây", "Chuối", "Sữa tươi", "Đường", "Đá xay"]
  }
];
// ===== STATE =====
let cart = {};
let favorites = JSON.parse(localStorage.getItem("mlemFavorites") || "[]");
let orderHistory = JSON.parse(localStorage.getItem("mlemOrders") || "[]");
let activeFilter = "all";
let searchQuery = "";
let discountRate = 0;
let currentUser = JSON.parse(localStorage.getItem("mlemCurrentUser") || "null");
let users = JSON.parse(localStorage.getItem("mlemUsers") || JSON.stringify([
  { name: "Demo User", email: "test@gmail.com", password: "123456" }
]));
let fdCurrentId = null;
let fdQtyVal = 1;
let currentPage = 1;
const ITEMS_PER_PAGE = 6;
const PROMO_CODES = {
  "MLEM10":   { rate: 0.10, label: "Giảm 10%" },
  "FREESHIP": { rate: 0,    label: "Freeship 🛵" },
  "SINHVIEN": { rate: 0.15, label: "Giảm 15% sinh viên 🎓" },
};

// ===== FORMAT =====
function formatPrice(p) { return p.toLocaleString("vi-VN") + "đ"; }

// ===== AUTH =====
function handleRegister() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirm").value;
  const errEl = document.getElementById("regError");
  if (!name||!email||!password||!confirm) { errEl.textContent="⚠️ Vui lòng điền đầy đủ!"; return; }
  if (password.length < 6) { errEl.textContent="⚠️ Mật khẩu tối thiểu 6 ký tự!"; return; }
  if (password !== confirm) { errEl.textContent="⚠️ Mật khẩu không khớp!"; return; }
  if (users.find(u => u.email === email)) { errEl.textContent="⚠️ Email đã được đăng ký!"; return; }
  const newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem("mlemUsers", JSON.stringify(users));
  errEl.textContent = "";
  closeModal("registerModal");
  loginUser(newUser);
  showToast("🎉 Đăng ký thành công! Chào " + name);
}

function handleLogin() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const errEl = document.getElementById("loginError");
  if (!email||!password) { errEl.textContent="⚠️ Vui lòng nhập đầy đủ!"; return; }
  const user = users.find(u => u.email===email && u.password===password);
  if (!user) { errEl.textContent="❌ Email hoặc mật khẩu không đúng!"; return; }
  errEl.textContent = "";
  closeModal("loginModal");
  loginUser(user);
  showToast("👋 Chào mừng trở lại, " + user.name + "!");
}

function loginUser(user) {
  currentUser = user;
  localStorage.setItem("mlemCurrentUser", JSON.stringify(user));
  document.getElementById("authButtons").style.display = "none";
  document.getElementById("userInfo").style.display = "flex";
  document.getElementById("userName").textContent = user.name;
}

function logout() {
  currentUser = null;
  localStorage.removeItem("mlemCurrentUser");
  document.getElementById("authButtons").style.display = "flex";
  document.getElementById("userInfo").style.display = "none";
  showToast("👋 Đã đăng xuất!");
}

// ===== MODAL =====
function openModal(id) {
  document.getElementById(id).classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeModal(id) {
  document.getElementById(id).classList.remove("active");
  document.body.style.overflow = "";
}
function closeModalOutside(e, id) { if (e.target.id === id) closeModal(id); }
function switchModal(from, to) { closeModal(from); setTimeout(() => openModal(to), 200); }

// ===== YÊU THÍCH =====
function toggleFavorite(id, e) {
  e.stopPropagation();
  const idx = favorites.indexOf(id);
  if (idx === -1) {
    favorites.push(id);
    showToast("❤️ Đã thêm vào yêu thích!");
  } else {
    favorites.splice(idx, 1);
    showToast("💔 Đã xoá khỏi yêu thích");
  }
  localStorage.setItem("mlemFavorites", JSON.stringify(favorites));
  renderMenu();
  if (document.getElementById("favPage").style.display !== "none") renderFavPage();
}

function isFav(id) { return favorites.includes(id); }

// ===== FOOD DETAIL MODAL =====
function openFoodDetail(id) {
  const food = foods.find(f => f.id === id);
  if (!food) return;
  fdCurrentId = id; fdQtyVal = 1;
  document.getElementById("fdImg").src = food.img;
  document.getElementById("fdImg").alt = food.name;
  document.getElementById("fdName").textContent = food.name;
  document.getElementById("fdRating").textContent = food.rating;
  document.getElementById("fdTime").textContent = food.time;
  document.getElementById("fdPrice").textContent = formatPrice(food.price);
  document.getElementById("fdDesc").textContent = food.desc;
  document.getElementById("fdQty").textContent = 1;
  const catNames = { com:"🍚 Cơm", mi:"🍜 Mì", trasua:"🧋 Trà Sữa", anvat:"🍟 Ăn Vặt", healthy:"🥗 Healthy" };
  document.getElementById("fdCat").textContent = catNames[food.cat] || "";
  const tagEl = document.getElementById("fdTag");
  if (food.tagLabel) { tagEl.textContent=food.tagLabel; tagEl.style.display="inline-block"; tagEl.className="food-detail-tag "+food.tag; }
  else tagEl.style.display = "none";
  const favBtn = document.getElementById("fdFavBtn");
  favBtn.textContent = isFav(id) ? "❤️ Đã thích" : "🤍 Yêu thích";
  favBtn.onclick = (e) => { toggleFavorite(id, e); favBtn.textContent = isFav(id) ? "❤️ Đã thích" : "🤍 Yêu thích"; };
  document.getElementById("fdIngredients").innerHTML =
    "<p class='ing-title'>🧾 Nguyên liệu:</p>" +
    food.ingredients.map(i => `<span class="ing-chip">${i}</span>`).join("");
  openModal("foodModal");
}
function fdChangeQty(d) { fdQtyVal = Math.max(1, fdQtyVal+d); document.getElementById("fdQty").textContent = fdQtyVal; }
function fdAddToCart() {
  if (!fdCurrentId) return;
  const food = foods.find(f => f.id === fdCurrentId);
  if (cart[fdCurrentId]) cart[fdCurrentId].qty += fdQtyVal;
  else cart[fdCurrentId] = { ...food, qty: fdQtyVal };
  closeModal("foodModal");
  showToast(`✅ Đã thêm ${fdQtyVal} x ${food.name}`);
  renderCart();
}

// ===== SKELETON LOADING =====
function showSkeleton() {
  const grid = document.getElementById("menuGrid");
  grid.innerHTML = Array(6).fill(0).map(() => `
    <div class="food-card skeleton-card">
      <div class="skeleton skeleton-img"></div>
      <div class="food-card-body">
        <div class="skeleton skeleton-text" style="width:60%;height:12px;margin-bottom:8px"></div>
        <div class="skeleton skeleton-text" style="width:90%;height:14px;margin-bottom:6px"></div>
        <div class="skeleton skeleton-text" style="width:50%;height:12px;margin-bottom:12px"></div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div class="skeleton skeleton-text" style="width:40%;height:16px"></div>
          <div class="skeleton" style="width:32px;height:32px;border-radius:50%"></div>
        </div>
      </div>
    </div>
  `).join("");
}

// ===== RENDER MENU =====
function getFilteredFoods() {
  return foods.filter(f => {
    const matchCat = activeFilter === "all" || f.cat === activeFilter;
    const matchSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });
}

function renderMenu() {
  showSkeleton();
  setTimeout(() => {
    const grid = document.getElementById("menuGrid");
    const filtered = getFilteredFoods();
    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
    if (currentPage > totalPages) currentPage = 1;
    const paged = filtered.slice((currentPage-1)*ITEMS_PER_PAGE, currentPage*ITEMS_PER_PAGE);
    grid.innerHTML = "";
    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state"><span class="emoji">🔍</span>Không tìm thấy món nào...<br><small>Thử tìm từ khác nhé!</small></div>`;
      renderPagination(0); return;
    }
    paged.forEach((food, i) => {
      const card = document.createElement("div");
      card.className = "food-card";
      card.style.animationDelay = `${i * 0.06}s`;
      card.innerHTML = `
        <div class="food-card-img" onclick="openFoodDetail(${food.id})">
          <img src="${food.img}" alt="${food.name}" loading="lazy" onerror="this.style.opacity='0.3'" />
          <button class="fav-btn ${isFav(food.id)?'active':''}" onclick="toggleFavorite(${food.id}, event)" title="Yêu thích">
            ${isFav(food.id) ? '❤️' : '🤍'}
          </button>
        </div>
        <div class="food-card-body">
          ${food.tagLabel ? `<span class="food-tag ${food.tag}">${food.tagLabel}</span>` : ""}
          <div class="food-card-name" onclick="openFoodDetail(${food.id})">${food.name}</div>
          <div class="food-card-meta">
            <span class="star">⭐ ${food.rating}</span>
            <span>• ${food.time}</span>
          </div>
          <div class="food-card-bottom">
            <span class="food-card-price">${formatPrice(food.price)}</span>
            <button class="btn-add" onclick="addToCart(${food.id}, event)">+</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
    renderPagination(totalPages);
  }, 400);
}

// ===== PHÂN TRANG =====
function renderPagination(totalPages) {
  const old = document.getElementById("pagination");
  if (old) old.remove();
  if (totalPages <= 1) return;
  const nav = document.createElement("div");
  nav.id = "pagination"; nav.className = "pagination";
  const prev = document.createElement("button");
  prev.className = "page-btn arrow" + (currentPage===1?" disabled":"");
  prev.innerHTML = "←";
  prev.onclick = () => { if(currentPage>1){currentPage--;renderMenu();scrollToMenu();} };
  nav.appendChild(prev);
  const pages = [];
  pages.push(1);
  if (currentPage > 3) pages.push("...");
  for (let i=Math.max(2,currentPage-1); i<=Math.min(totalPages-1,currentPage+1); i++) pages.push(i);
  if (currentPage < totalPages-2) pages.push("...");
  if (totalPages > 1) pages.push(totalPages);
  pages.forEach(p => {
    if (p === "...") {
      const d = document.createElement("span");
      d.className = "page-dots"; d.textContent = "...";
      nav.appendChild(d);
    } else {
      const btn = document.createElement("button");
      btn.className = "page-btn" + (p===currentPage?" active":"");
      btn.textContent = "Trang " + p;
      btn.onclick = () => { currentPage=p; renderMenu(); scrollToMenu(); };
      nav.appendChild(btn);
    }
  });
  const next = document.createElement("button");
  next.className = "page-btn arrow" + (currentPage===totalPages?" disabled":"");
  next.innerHTML = "→";
  next.onclick = () => { if(currentPage<totalPages){currentPage++;renderMenu();scrollToMenu();} };
  nav.appendChild(next);
  document.getElementById("menuGrid").after(nav);
}
function scrollToMenu() { document.getElementById("menu").scrollIntoView({behavior:"smooth"}); }

// ===== GIỎ HÀNG =====
function addToCart(id, event) {
  const food = foods.find(f => f.id===id);
  if (!food) return;
  if (cart[id]) cart[id].qty += 1; else cart[id] = { ...food, qty:1 };
  if (event) {
    const btn = event.target;
    btn.style.transform = "scale(1.4) rotate(90deg)";
    setTimeout(() => { btn.style.transform=""; }, 300);
  }
  showToast(`✅ Đã thêm: ${food.name}`);
  renderCart();
}
function removeFromCart(id) { delete cart[id]; renderCart(); }
function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  renderCart();
}
function clearCart() { cart={}; discountRate=0; renderCart(); showToast("🗑️ Đã xoá giỏ hàng"); }

function renderCart() {
  const items = Object.values(cart);
  const itemsEl = document.getElementById("cartItems");
  const summaryEl = document.getElementById("cartSummary");
  const badgeEl = document.getElementById("cartBadge");
  const floatCount = document.getElementById("floatCount");
  const floatCart = document.getElementById("floatCart");
  const totalItems = items.reduce((s,i) => s+i.qty, 0);
  badgeEl.textContent = totalItems;
  floatCount.textContent = totalItems;
  if (window.innerWidth <= 860) floatCart.style.display = totalItems>0?"flex":"none";
  if (items.length === 0) {
    itemsEl.innerHTML = `<div class="cart-empty">Giỏ hàng trống 😢<br/><small>Thêm món ngon nào!</small></div>`;
    summaryEl.style.display = "none"; return;
  }
  summaryEl.style.display = "block";
  itemsEl.innerHTML = items.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}" onerror="this.style.display='none'" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id},+1)">+</button>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join("");
  const subtotal = items.reduce((s,i) => s+i.price*i.qty, 0);
  const ship = subtotal>=99000?0:15000;
  const discount = Math.round(subtotal*discountRate);
  const total = subtotal-discount+ship;
  document.getElementById("subTotal").textContent = formatPrice(subtotal);
  document.getElementById("shipFee").textContent = ship===0?"Miễn phí 🎉":formatPrice(ship);
  document.getElementById("grandTotal").textContent = formatPrice(total);
}

function applyPromo() {
  const code = document.getElementById("promoCode").value.trim().toUpperCase();
  if (!code) { showToast("⚠️ Nhập mã trước!"); return; }
  if (PROMO_CODES[code]) { discountRate=PROMO_CODES[code].rate; showToast(`🎉 ${PROMO_CODES[code].label}!`); renderCart(); }
  else showToast("❌ Mã không hợp lệ!");
}

/* ===== CHECKOUT ===== */
function checkout() {
  const items = Object.values(cart);
  if (items.length === 0) { showToast("⚠️ Giỏ hàng trống rồi!"); return; }
  renderCheckout();
  document.querySelector(".hero").style.display = "none";
  document.querySelector(".filters").style.display = "none";
  document.querySelector(".main-layout").style.display = "none";
  document.querySelector("footer").style.display = "none";
  document.getElementById("checkoutPage").style.display = "flex";
  document.getElementById("checkoutPage").style.flexDirection = "column";
  window.scrollTo({top:0, behavior:"smooth"});
}

function closeCheckout() {
  document.getElementById("checkoutPage").style.display = "none";
  document.getElementById("successOverlay").classList.remove("show");
  document.querySelector(".hero").style.display = "";
  document.querySelector(".filters").style.display = "";
  document.querySelector(".main-layout").style.display = "";
  document.querySelector("footer").style.display = "";
  window.scrollTo({top:0, behavior:"smooth"});
}
function renderCheckout() {
  const items = Object.values(cart);
  document.getElementById("orderItems").innerHTML = items.map(item => `
    <div class="order-item">
      <img src="${item.img||''}" alt="${item.name}" onerror="this.style.display='none'" />
      <div class="order-item-info">
        <div class="order-item-name">${item.name}</div>
        <div class="order-item-qty">x${item.qty}</div>
      </div>
      <div class="order-item-price">${formatPrice(item.price*item.qty)}</div>
    </div>
  `).join("");
  discountRate = 0;
  document.getElementById("promoMsg").textContent = "";
  document.getElementById("promoInput").value = "";
  if (currentUser) {
    const el = document.getElementById("fullName");
    if (el && !el.value) el.value = currentUser.name;
  }
  updateCoSummary(); 
}
function updateCoSummary() {
  const items = Object.values(cart);
  const subtotal = items.reduce((s,i) => s + (Number(i.price)||0)*(Number(i.qty)||0), 0);
  const discount = Math.round(subtotal * discountRate);
  const discounted = subtotal - discount;
  const ship = discounted >= 99000 ? 0 : 15000;
  const total = discounted + ship;
  document.getElementById("coSubtotal").textContent = formatPrice(subtotal);
  document.getElementById("coShip").textContent = ship===0?"Miễn phí 🎉":formatPrice(ship);
  document.getElementById("coTotal").textContent = formatPrice(total);
  const dr = document.getElementById("coDiscountRow");
  if (discount>0) { dr.style.display="flex"; document.getElementById("coDiscount").textContent="−"+formatPrice(discount); }
  else dr.style.display = "none";
}

function applyPromoCheckout() {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  const msgEl = document.getElementById("promoMsg");
  if (!code) { showToast("⚠️ Nhập mã trước!"); return; }
  if (PROMO_CODES[code]) { discountRate=PROMO_CODES[code].rate; msgEl.textContent="✅ "+PROMO_CODES[code].label+"!"; updateCoSummary(); }
  else { msgEl.textContent=""; showToast("❌ Mã không hợp lệ!"); }
}

function selectOption(el, group) {
  document.querySelectorAll(`input[name="${group}"]`).forEach(r => r.closest(".radio-option").classList.remove("selected"));
  el.classList.add("selected");
}
function placeOrder() {
  const name    = document.getElementById("fullName").value.trim();
  const phone   = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const city    = document.getElementById("city").value.trim();
  if (!name)    { showToast("⚠️ Nhập họ tên!"); return; }
  if (!phone)   { showToast("⚠️ Nhập số điện thoại!"); return; }
  if (!address) { showToast("⚠️ Nhập địa chỉ!"); return; }
  if (!city)    { showToast("⚠️ Nhập thành phố!"); return; }

  const items = Object.values(cart);
  const subtotal = items.reduce((s,i) => s+i.price*i.qty, 0);
  const ship = subtotal>=99000?0:15000;
  const total = subtotal-Math.round(subtotal*discountRate)+ship;
  const code = "#MLEM" + Math.floor(Math.random()*90000+10000);
  const order = {
    code, date: new Date().toLocaleString("vi-VN"),
    items: items.map(i => ({ name:i.name, qty:i.qty, price:i.price, img:i.img })),
    total, address: `${address}, ${city}`, name, phone
  };
  orderHistory.unshift(order);
  localStorage.setItem("mlemOrders", JSON.stringify(orderHistory.slice(0,20)));
  document.getElementById("orderCode").textContent = code;
  document.getElementById("successOverlay").classList.add("show");
  cart = {}; discountRate = 0;
  renderCart();
}

// ===== TRANG YÊU THÍCH =====
function openFavPage() {
  document.querySelector(".hero").style.display = "none";
  document.querySelector(".filters").style.display = "none";
  document.querySelector(".main-layout").style.display = "none";
  document.querySelector("footer").style.display = "none";
  document.getElementById("favPage").style.display = "block";
  document.getElementById("checkoutPage").style.display = "none";
  document.getElementById("historyPage").style.display = "none";
  renderFavPage();
  window.scrollTo({top:0, behavior:"smooth"});
}

function renderFavPage() {
  const favFoods = foods.filter(f => isFav(f.id));
  const grid = document.getElementById("favGrid");
  if (favFoods.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><span class="emoji">🤍</span>Chưa có món yêu thích<br><small>Nhấn ❤️ trên món ăn để lưu lại!</small></div>`;
    return;
  }
  grid.innerHTML = favFoods.map((food,i) => `
    <div class="food-card" style="animation-delay:${i*0.06}s">
      <div class="food-card-img" onclick="openFoodDetail(${food.id})">
        <img src="${food.img}" alt="${food.name}" loading="lazy" />
        <button class="fav-btn active" onclick="toggleFavorite(${food.id}, event)">❤️</button>
      </div>
      <div class="food-card-body">
        ${food.tagLabel?`<span class="food-tag ${food.tag}">${food.tagLabel}</span>`:""}
        <div class="food-card-name" onclick="openFoodDetail(${food.id})">${food.name}</div>
        <div class="food-card-meta"><span class="star">⭐ ${food.rating}</span><span>• ${food.time}</span></div>
        <div class="food-card-bottom">
          <span class="food-card-price">${formatPrice(food.price)}</span>
          <button class="btn-add" onclick="addToCart(${food.id}, event)">+</button>
        </div>
      </div>
    </div>
  `).join("");
}

// ===== TRANG LỊCH SỬ ĐƠN HÀNG =====
function openHistoryPage() {
  document.querySelector(".hero").style.display = "none";
  document.querySelector(".filters").style.display = "none";
  document.querySelector(".main-layout").style.display = "none";
  document.querySelector("footer").style.display = "none";
  document.getElementById("historyPage").style.display = "block";
  document.getElementById("checkoutPage").style.display = "none";
  document.getElementById("favPage").style.display = "none";
  renderHistoryPage();
  window.scrollTo({top:0, behavior:"smooth"});
}

function renderHistoryPage() {
  const list = document.getElementById("historyList");
  if (orderHistory.length === 0) {
    list.innerHTML = `<div class="empty-state"><span class="emoji">📋</span>Chưa có đơn hàng nào<br><small>Hãy đặt món đầu tiên của bạn!</small></div>`;
    return;
  }
  list.innerHTML = orderHistory.map(o => `
    <div class="history-card">
      <div class="history-header">
        <div>
          <span class="history-code">${o.code}</span>
          <span class="history-date">${o.date}</span>
        </div>
        <span class="history-total">${formatPrice(o.total)}</span>
      </div>
      <div class="history-items">
        ${o.items.map(i => `
          <div class="history-item">
            <img src="${i.img||''}" onerror="this.style.display='none'" />
            <span>${i.name} x${i.qty}</span>
            <span>${formatPrice(i.price*i.qty)}</span>
          </div>
        `).join("")}
      </div>
      <div class="history-footer">
        <span>📍 ${o.address}</span>
        <span class="history-status">✅ Đã giao</span>
      </div>
    </div>
  `).join("");
}

function closePage(pageId) {
  document.getElementById(pageId).style.display = "none";
  document.getElementById("successOverlay").classList.remove("show");
  document.querySelector(".hero").style.display = "";
  document.querySelector(".filters").style.display = "";
  document.querySelector(".main-layout").style.display = "";
  document.querySelector("footer").style.display = "";
  window.scrollTo({top:0, behavior:"smooth"});
}

// ===== TOGGLE CART =====
function toggleCart() { document.getElementById("cartSidebar").classList.toggle("open"); }

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._timeout);
  t._timeout = setTimeout(() => t.classList.remove("show"), 2500);
}

// ===== EVENTS =====
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.cat;
    currentPage = 1;
    renderMenu();
  });
});

document.getElementById("searchInput").addEventListener("input", e => {
  searchQuery = e.target.value;
  currentPage = 1;
  renderMenu();
});

document.addEventListener("click", e => {
  const sidebar = document.getElementById("cartSidebar");
  const floatCart = document.getElementById("floatCart");
  const header = document.querySelector("header");
  if (window.innerWidth<=860 && sidebar.classList.contains("open") &&
    !sidebar.contains(e.target) && !floatCart.contains(e.target) && !header.contains(e.target)) {
    sidebar.classList.remove("open");
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    if (document.getElementById("loginModal").classList.contains("active")) handleLogin();
    if (document.getElementById("registerModal").classList.contains("active")) handleRegister();
  }
  if (e.key === "Escape") {
    ["loginModal","registerModal","foodModal"].forEach(id => {
      if (document.getElementById(id).classList.contains("active")) closeModal(id);
    });
  }
});

function checkMobile() {
  if (window.innerWidth > 860) document.getElementById("floatCart").style.display = "none";
}
window.addEventListener("resize", checkMobile);

// ===== KHỞI ĐỘNG =====
if (currentUser) loginUser(currentUser);
renderMenu();
renderCart();
checkMobile();
-- Optional: select the database
USE etwotwo1_menu;

-- Add Arabic columns if missing (run once)
ALTER TABLE categories ADD COLUMN name_ar VARCHAR(255) NULL;
ALTER TABLE items ADD COLUMN name_ar VARCHAR(255) NULL;
ALTER TABLE items ADD COLUMN description_ar TEXT NULL;

-- Categories (IDs align with script.js keys)
INSERT INTO categories (id, name, name_ar, image) VALUES
    (1, 'Coffee Bottle', 'قهوة في زجاجة', NULL),
    (2, 'Other', 'أخرى', NULL),
    (3, 'Dessert', 'حلويات', NULL),
    (4, 'Milkshake & Mojito', 'ميلك شيك و موهيتو', NULL),
    (5, 'Ice Cream', 'آيس كريم', NULL),
    (6, 'Breakfast', 'إفطار', NULL),
    (7, 'E22 Special', 'E22 خاص', NULL),
    (8, 'Hot Coffee', 'قهوة ساخنة', NULL),
    (9, 'Cold Coffee', 'قهوة باردة', NULL),
    (10, 'Black Coffee', 'قهوة سوداء', NULL),
    (11, 'Filter Coffee', 'قهوة مُفلترة', NULL)
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    name_ar = VALUES(name_ar),
    image = VALUES(image);

-- Items (prices stored as numbers)
INSERT INTO items (category_id, name, name_ar, price, description, description_ar, image) VALUES
    -- coffee-bottle (category_id: 1)
    (1, 'White Cold Brew', 'وايت كولد بريو', 130.00, 'Creamy cold brew with milk, smooth and refreshing', 'قهوة باردة كريمية مع الحليب ومنعشة', 'images/coffee-bottle/WhiteColdBrewBottle.png'),
    (1, 'Cold Brew', 'كولد بريو', 120.00, 'Smooth cold brew coffee, steeped for maximum flavor', 'قهوة باردة، منقوعة لأقصى نكهة', 'images/coffee-bottle/ColdBrewBottle.png'),
    (1, 'Spanish Latte', 'لاتيه إسباني', 100.00, 'Espresso with sweetened condensed milk, rich and smooth', 'إسبريسو مع حليب محلى مكثف وغني', 'images/coffee-bottle/SpanishLatteBottle.png'),
    (1, 'Hibiscus', 'كركديه', 100.00, 'Refreshing hibiscus drink, tangy and fruity', 'مشروب كركديه منعش، منعش وفاكهي', 'images/coffee-bottle/HibiscusBottle.png'),

    -- other (category_id: 2)
    (2, 'Ice Tea Lemon', 'شاي مثلج بالليمون', 25.00, 'Refreshing iced tea with a zesty lemon flavor', 'شاي مثلج منعش بنكهة الليمون المنعشة', 'images/other/IceTeaLemonother.png'),
    (2, 'Peach Iced Tea', 'شاي مثلج بالخوخ', 25.00, 'Chilled iced tea infused with sweet peach flavor', 'شاي مثلج بارد بنكهة الخوخ الحلوة', 'images/other/PeachIcedTeaother.png'),
    (2, 'Dark Hot Chocolate', 'شوكولاتة ساخنة داكنة', 29.00, 'Rich and creamy dark hot chocolate', 'شوكولاتة ساخنة داكنة غنية وكريمية', 'images/other/DarkHotChocolateother.png'),

    -- desert (category_id: 3)
    (3, 'Cookies', 'كوكيز', 15.00, 'Freshly baked cookies, crispy and delicious', 'كوكيز مخبوزة طازجة ومقرمشة', 'images/desert/CookiesDESERT.png'),
    (3, 'Pistachio Molten', 'بستاشيو مولتن', 26.00, 'Warm pistachio molten cake with gooey center', 'كعكة بستاشيو دافئة مع مركز كريمي', 'images/desert/PistachioMoltenDESERT.png'),
    (3, 'San Sebastian', 'سان سيباستيان', 28.00, 'Traditional Basque cheesecake, creamy and rich', 'كعكة جبن باسكية تقليدية، كريمية وغنية', 'images/desert/SanSebastianDESERT.png'),
    (3, 'Chocolate Molten', 'شوكولاتة مولتن', 26.00, 'Warm chocolate molten cake with flowing center', 'كعكة شوكولاتة دافئة مع مركز سائل', 'images/desert/ChocolateMoltenDESERT.png'),
    (3, 'E22 Tiramisu', 'E22 تيراميسو', 15.00, 'Classic Italian tiramisu with coffee and mascarpone', 'تيراميسو إيطالي كلاسيكي مع القهوة والمسكربون', 'images/desert/E22TiramisuDESERT.png'),
    (3, 'Affogato Sandwich', 'أفوجاتو ساندويتش', 21.00, 'Ice cream sandwich with espresso, indulgent treat', 'ساندويتش آيس كريم مع إسبريسو، متعة فاخرة', 'images/desert/AffogatoSandwichDESERT.png'),
    (3, 'Banana Pudding', 'بودينج الموز', 29.00, 'Creamy banana pudding with vanilla wafers', 'بودينج موز كريمي مع رقائق الفانيليا', 'images/desert/BananaPuddingDESERT.png'),
    (3, 'Bear Mousse', 'موس الدب', 27.00, 'Rich chocolate mousse dessert, light and airy', 'حلوى موس شوكولاتة غنية وخفيفة', 'images/desert/BearMousseDESERT.png'),
    (3, 'Latte Pudding', 'بودينج اللاتيه', 29.00, 'Coffee-flavored pudding with latte essence', 'بودينج بنكهة القهوة مع جوهر اللاتيه', 'images/desert/LattePuddingDESERT.png'),
    (3, 'Coconut Nutella cake', 'كعكة جوز الهند والنوتيلا', 29.00, 'Decadent cake with coconut and Nutella layers', 'كعكة فاخرة مع طبقات جوز الهند والنوتيلا', 'images/desert/CoconutNutellacakeDESERT.png'),

    -- milkshake-mojito (category_id: 4)
    (4, 'Lotus Milkshake', 'ميلك شيك اللوتس', 28.00, 'Delicious Lotus flavored milkshake, creamy and sweet', 'ميلك شيك بنكهة اللوتس لذيذ، كريمي وحلو', 'images/milkshake/LOTUSMILKSHAKESMilkshakemojito.png'),
    (4, 'Mango Milkshake', 'ميلك شيك المانجو', 31.00, 'Fresh and fruity mango milkshake', 'ميلك شيك مانجو طازج وفاكهي', 'images/milkshake/MANGOMILKSHAKESMilkshakemojito.png'),
    (4, 'Oreo Milkshake', 'ميلك شيك الأوريو', 28.00, 'Classic Oreo milkshake with whipped cream', 'ميلك شيك أوريو كلاسيكي مع كريمة مخفوقة', 'images/milkshake/OREOMILKSHAKESMilkshakemojito.png'),
    (4, 'Strawberry Milkshake', 'ميلك شيك الفراولة', 31.00, 'Fresh strawberry milkshake, fruity and refreshing', 'ميلك شيك فراولة طازج، فاكهي ومنعش', 'images/milkshake/StrawberryMilkshakeMilkshakemojito.png'),
    (4, 'Matcha Protein Shake', 'مشروب بروتين ماتشا', 37.00, 'Healthy protein shake with matcha flavor', 'مشروب بروتين صحي بنكهة الماتشا', 'images/milkshake/MATCHAPROTEINSHAKEMilkshakemojito.png'),
    (4, 'Classic Protein Shake', 'مشروب بروتين كلاسيكي', 35.00, 'Traditional protein shake, smooth and nourishing', 'مشروب بروتين تقليدي، ناعم ومغذي', 'images/milkshake/CLASSICPROTEINSHAKEMilkshakemojito.png'),
    (4, 'Vanilla Milkshake', 'ميلك شيك الفانيليا', 28.00, 'Creamy vanilla milkshake, classic and smooth', 'ميلك شيك الفانيليا كريمي وكلاسيكي', 'images/cold-coffee/VanillaMilkshakeColdCoffee.png'),
    (4, 'Passion Fruit Mojito', 'موهيتو فواكه العاطفة', 21.00, 'Exotic passion fruit mojito, refreshing and sweet', 'موهيتو فواكه العاطفة الغريبة، منعش وحلو', 'images/mojito/PASSIONFRUITMOJITOMilkshakemojito.png'),
    (4, 'Strawberry Mojito', 'موهيتو الفراولة', 21.00, 'Sweet and fruity strawberry mojito', 'موهيتو فراولة حلو وفاكهي', 'images/mojito/STRWBERRYMOJITOMilkshakemojito.png'),
    (4, 'Classic Mojito', 'موهيتو كلاسيكي', 21.00, 'Traditional mojito with fresh mint and lime', 'موهيتو تقليدي مع النعناع الطازج والليمون', 'images/mojito/CLASSICMOJITOMilkshakemojito.png'),
    (4, 'Blueberry Mojito', 'موهيتو التوت الأزرق', 21.00, 'Refreshing blueberry mojito with a fruity twist', 'موهيتو التوت الأزرق المنعش مع لمسة فاكهية', 'images/mojito/BLUEBERRYMOJITOMilkshakemojito.png'),
    (4, 'Electronic Mojito', 'موهيتو إلكتروني', 21.00, 'Unique mojito with a modern twist', 'موهيتو فريد مع لمسة عصرية', 'images/mojito/ELECTRONICMOJITOMilkshakemojito.png'),

    -- ice-cream (category_id: 5)
    (5, 'ICE CREAM', 'آيس كريم', 12.00, 'Classic ice cream, smooth and creamy', 'آيس كريم كلاسيكي وكريمي', 'images/ice-cream/ICECREAMIcecream.png'),
    (5, 'Affogato', 'أفوغاتو', 21.00, 'Vanilla ice cream topped with espresso shot', 'آيس كريم فانيليا مع جرعة من الإسبريسو', 'images/ice-cream/AffogatoIcecream.png'),
    (5, 'Triple X', 'تريبل إكس', 31.00, 'Decadent triple flavor ice cream', 'آيس كريم غني بثلاث نكهات مختلفة', 'images/ice-cream/TripleXIcecream.png'),
    (5, 'Acai', 'أساي', 36.00, 'Refreshing acai berry ice cream, healthy and fruity', 'آيس كريم توت الأساي منعش، صحي وفاكهي', 'images/ice-cream/AcaiIcecream.png'),

    -- breakfast (category_id: 6)
    (6, 'Halloumi Eggs Sandwich', 'ساندويتش البيض والجبن الحلومي', 28.00, 'Hearty sandwich with halloumi cheese and eggs', 'ساندويتش شهي مع جبن الحلومي والبيض', 'images/breakfast/HalloumiEggsSandwichBreakfast.png'),
    (6, 'Cheese Croissant', 'كرواسون بالجبن', 16.00, 'Buttery croissant filled with cheese', 'كرواسون زبدي محشو بالجبن', 'images/breakfast/CheeseCroissantBreakfast.png'),
    (6, 'Zaatar Croissant', 'كرواسون بالزعتر', 15.00, 'Flaky croissant with classic zaatar filling', 'كرواسون مقرمش محشو بالزعتر الكلاسيكي', 'images/breakfast/ZaatarCroissantBreakfast.png'),
    (6, 'Pistachio Croissant', 'كرواسون بالفستق', 14.00, 'Flaky croissant with pistachio filling', 'كرواسون مقرمش محشو بالفستق', 'images/breakfast/PistachioCroissantBreakfast.png'),
    (6, 'Chocolate Croissant', 'كرواسون بالشوكولاتة', 14.00, 'Buttery croissant filled with chocolate', 'كرواسون زبدي محشو بالشوكولاتة', 'images/breakfast/ChocolateCroissantBreakfast.png'),

    -- special (category_id: 7)
    (7, 'Hibiscus', 'كركديه', 25.00, 'Refreshing hibiscus drink, floral and tangy', 'مشروب كركديه منعش، زهري وحامض قليلاً', 'images/special/HibiscusSpecial.png'),
    (7, 'Acai Smoothie', 'سموذي الأساي', 34.00, 'Healthy acai berry smoothie, fruity and refreshing', 'سموذي توت الأساي الصحي، فاكهي ومنعش', 'images/special/AcaiSmoothieSpecial.png'),
    (7, 'Pistachio', 'فستق', 31.00, 'Creamy pistachio drink, rich and nutty', 'مشروب الفستق الكريمي، غني ومذاقه مكسرات', 'images/special/PistachioSpecial.png'),
    (7, 'Mango & Acai Smoothie', 'سموذي المانجو والأساي', 36.00, 'Tropical mango blended with acai, sweet and healthy', 'سموذي المانجو الاستوائي ممزوج مع الأساي، حلو وصحي', 'images/special/MangoAcaiSmoothieSpecial.png'),
    (7, 'E22 Frappe', 'E22 فرابيه', 26.00, 'Iced blended coffee with our signature flavors', 'قهوة مثلجة مخلوطة بنكهاتنا المميزة', 'images/special/E22FrappeSpecial.png'),
    (7, 'Matcha Frappe', 'فرابيه ماتشا', 29.00, 'Iced blended matcha with milk, smooth and refreshing', 'فرابيه ماتشا مثلج مع الحليب، سلس ومنعش', 'images/special/MatchaFrappeSpecial.png'),
    (7, 'E22 Mocha', 'E22 موكا', 26.00, 'Premium mocha with espresso and dark chocolate', 'موكا فاخر مع الإسبريسو والشوكولاتة الداكنة', 'images/special/E22MochaSpecial.png'),

    -- hot-coffee (category_id: 8)
    (8, 'Red Velvet Latte', 'لاتيه ريد فلفت', 27.00, 'Creamy latte with red velvet flavor', 'لاتيه كريمي بنكهة ريد فلفت', 'images/hot-coffee/RedVelvetLatteHotCoffee.png'),
    (8, 'Hot Spanish Latte', 'سبانيش لاتيه ساخن', 27.00, 'Espresso with steamed milk and caramel, sweet and smooth', 'إسبريسو مع حليب مبخر والكراميل، حلو وسلس', 'images/hot-coffee/HotSpanishLatteHotCoffee.png'),
    (8, 'Latte', 'لاتيه', 25.00, 'Espresso with steamed milk, creamy and smooth', 'إسبريسو مع حليب مبخر وكريمي', 'images/hot-coffee/LatteHotCoffee.png'),
    (8, 'Cappuccino', 'كابتشينو', 25.00, 'Equal parts espresso, steamed milk, and foam, perfectly layered', 'أجزاء متساوية من الإسبريسو والحليب المبخر والرغوة، متدرجة بشكل مثالي', 'images/hot-coffee/CappuccinoHotCoffee.png'),
    (8, 'Flat White', 'فلات وايت', 25.00, 'Espresso with microfoam milk, smooth and rich', 'إسبريسو مع حليب مخملي، سلس وغني', 'images/hot-coffee/FlatWhiteHotCoffee.png'),
    (8, 'Cortado', 'كورتادو', 24.00, 'Espresso with a small amount of steamed milk', 'إسبريسو مع كمية صغيرة من الحليب المبخر', 'images/hot-coffee/CortadoHotCoffee.png'),
    (8, 'Piccolo', 'بيكولو', 21.00, 'Small, strong espresso with a touch of milk', 'إسبريسو صغير وقوي مع قليل من الحليب', 'images/hot-coffee/PiccoloHotCoffee.png'),
    (8, 'Matcha Latte', 'لاتيه ماتشا', 29.00, 'Iced or hot matcha with steamed milk, smooth and vibrant', 'لاتيه ماتشا ساخن أو مثلج مع الحليب المبخر، سلس ومنعش', 'images/hot-coffee/MatchaLatteHotCoffee.png'),

    -- cold-coffee (category_id: 9)
    (9, 'Rose Latte', 'لاتيه الورد', 27.00, 'Iced latte rose flavor', 'لاتيه مثلج بنكهات الورد', 'images/cold-coffee/RoseLatteColdCoffee.png'),
    (9, 'V60 Cold', 'V60 بارد', 31.00, 'Specialty pour-over coffee served cold', 'قهوة مفلترة مميزة تقدم باردة', 'images/cold-coffee/V60ColdColdCoffee.png'),
    (9, 'Ice Americano', 'أمريكانو مثلج', 19.00, 'Espresso over ice with water, refreshing and bold', 'إسبريسو على الثلج مع الماء، منعش وجريء', 'images/cold-coffee/IceAmericanoColdCoffee.png'),
    (9, 'The Eagle', 'ذا إيجل', 31.00, 'Signature iced coffee blend with intense flavor', 'خليط القهوة المثلجة المميز بنكهات قوية', 'images/cold-coffee/TheEagleColdCoffee.png'),
    (9, 'Crema Brulee', 'كريما بروليه', 26.00, 'Iced coffee with creamy brulee topping, sweet and rich', 'قهوة مثلجة مع طبقة كريمية من البروليه، حلوة وغنية', 'images/cold-coffee/CremaBruleeColdCoffee.png'),
    (9, 'Cold Brew', 'قهوة باردة', 29.00, 'Slow-steeped coffee, smooth and less acidic', 'قهوة منقوعة ببطء وأقل حموضة', 'images/cold-coffee/ColdBrewColdCoffee.png'),
    (9, 'Ice Latte', 'لاتيه مثلج', 25.00, 'Espresso with cold milk over ice, smooth and creamy', 'إسبريسو مع حليب بارد على الثلج وكريمي', 'images/cold-coffee/IceLatteColdCoffee.png'),
    (9, 'Pistachio Latte', 'لاتيه الفستق', 27.00, 'Espresso with pistachio flavor and cold milk', 'لاتيه مع نكهة الفستق وحليب بارد', 'images/cold-coffee/PistachioLatteColdCoffee.png'),
    (9, 'Caramel Latte', 'لاتيه الكراميل', 27.00, 'Espresso with caramel syrup and cold milk', 'لاتيه مع شراب الكراميل وحليب بارد', 'images/cold-coffee/CaramelLatteColdCoffee.png'),
    (9, 'White Mocha Latte', 'لاتيه وايت موكا', 27.00, 'Espresso with white chocolate and cold milk', 'لاتيه مع الشوكولاتة البيضاء وحليب بارد', 'images/cold-coffee/WhiteMochaLatteColdCoffee.png'),
    (9, 'Dates Latte', 'لاتيه التمر', 27.00, 'Espresso with dates syrup and cold milk', 'لاتيه مع شراب التمر وحليب بارد', 'images/cold-coffee/DatesLatteColdCoffee.png'),
    (9, 'Spanish Latte', 'سبانيش لاتيه', 27.00, 'Espresso with condensed milk and cold milk over ice', 'لاتيه مع الحليب المكثف وحليب بارد مع الثلج', 'images/cold-coffee/SpanishLatteColdCoffee.png'),

    -- black-coffee (category_id: 10)
    (10, 'Double Espresso', 'إسبريسو مزدوج', 17.00, 'Double shot of espresso, extra strong and bold', 'جرعتان من الإسبريسو، قوي جداً وجريء', 'images/black-coffee/DoubleEspressoBlackCoffee.png'),
    (10, 'Americano', 'أمريكانو', 19.00, 'Espresso with hot water, smooth and balanced', 'إسبريسو مع ماء ساخن ومتوازن', 'images/black-coffee/AmericanoBlackCoffee.png'),
    (10, 'V60', 'V60', 31.00, 'Specialty pour-over coffee with rich aroma', 'قهوة مفلترة مميزة بنكهة غنية وعطرية', 'images/black-coffee/V60BlackCoffee.png'),
    (10, 'Chemex', 'كيمكس', 31.00, 'Smooth pour-over coffee brewed in a Chemex', 'قهوة مفلترة سلسة مخمرة بطريقة كيمكس', 'images/black-coffee/ChemexBlackCoffee.png'),

    -- filter-coffee (category_id: 11)
    (11, 'V60 Ethiopia', 'V60 إثيوبيا', 32.00, 'Mango, blueberry, dark plum, mandarine', 'مانجو، توت أزرق، برقوق داكن، يوسفي', 'images/black-coffee/V60BlackCoffee.png'),
    (11, 'V60 Tabaco', 'V60 تباكو', 37.00, 'Rich and bold tobacco notes', 'نكهات تبغ غنية وجريئة', 'images/black-coffee/V60BlackCoffee.png'),
    (11, 'V60 Yemen', 'V60 اليمن', 60.00, 'Strawberry, peach and black tea with bergamot, milk chocolate', 'فراولة، خوخ وشاي أسود مع برغموت، شوكولاتة بالحليب', 'images/black-coffee/V60BlackCoffee.png'),
    (11, 'V60 Cheese Cake', 'V60 تشيز كيك', 37.00, 'Creamy cheesecake flavor notes', 'نكهات كعكة الجبن الكريمية', 'images/black-coffee/V60BlackCoffee.png'),
    (11, 'V60 Banana Pudding', 'V60 بودينج الموز', 37.00, 'Sweet banana pudding essence', 'جوهر بودينج الموز الحلو', 'images/black-coffee/V60BlackCoffee.png'),
    (11, 'V60 Costa Rica', 'V60 كوستا ريكا', 37.00, 'Plum, molasses, cherry, bakers chocolate', 'برقوق، دبس، كرز، شوكولاتة الخباز', 'images/black-coffee/V60BlackCoffee.png'),
    (11, 'V60 Coconut X Peach', 'V60 جوز الهند والخوخ', 37.00, 'Sweet, nutty and creamy with tropical essence, hint of peach', 'حلو، مكسراتي وكريمي مع جوهر استوائي، لمسة من الخوخ', 'images/black-coffee/V60BlackCoffee.png'),
    (11, 'V60 Colombia', 'V60 كولومبيا', 35.00, 'Peach, cherry, red grapes, dark honey, pineapple', 'خوخ، كرز، عنب أحمر، عسل داكن، أناناس', 'images/black-coffee/V60BlackCoffee.png');

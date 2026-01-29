// Current language (default: English)
let currentLang = 'en';

// Combine translations from separate files
const translations = {
    en: translationsEn,
    ar: translationsAr
};

// Menu items data with images, descriptions, and AED prices
// Prices converted to AED (approximate conversion)
let menuData = {
    'coffee-bottle': [
        { name: 'White Cold Brew', nameAr: 'وايت كولد بريو', price: '130 AED', description: 'Creamy cold brew with milk, smooth and refreshing', descriptionAr: 'قهوة باردة كريمية مع الحليب ومنعشة', image: 'images/coffee-bottle/WhiteColdBrewBottle.png' },
        { name: 'Cold Brew', nameAr: 'كولد بريو', price: '120 AED', description: 'Smooth cold brew coffee, steeped for maximum flavor', descriptionAr: 'قهوة باردة، منقوعة لأقصى نكهة', image: 'images/coffee-bottle/ColdBrewBottle.png' },
        { name: 'Spanish Latte', nameAr: 'لاتيه إسباني', price: '100 AED', description: 'Espresso with sweetened condensed milk, rich and smooth', descriptionAr: 'إسبريسو مع حليب محلى مكثف وغني', image: 'images/coffee-bottle/SpanishLatteBottle.png' },
        { name: 'Hibiscus', nameAr: 'كركديه', price: '100 AED', description: 'Refreshing hibiscus drink, tangy and fruity', descriptionAr: 'مشروب كركديه منعش، منعش وفاكهي', image: 'images/coffee-bottle/HibiscusBottle.png' }
    ],
    'other': [
        {
            name: 'Ice Tea Lemon',
            nameAr: 'شاي مثلج بالليمون',
            price: '25.00 AED',
            description: 'Refreshing iced tea with a zesty lemon flavor',
            descriptionAr: 'شاي مثلج منعش بنكهة الليمون المنعشة',
            image: 'images/other/IceTeaLemonother.png'
        },
        {
            name: 'Peach Iced Tea',
            nameAr: 'شاي مثلج بالخوخ',
            price: '25.00 AED',
            description: 'Chilled iced tea infused with sweet peach flavor',
            descriptionAr: 'شاي مثلج بارد بنكهة الخوخ الحلوة',
            image: 'images/other/PeachIcedTeaother.png'
        },
        {
            name: 'Dark Hot Chocolate',
            nameAr: 'شوكولاتة ساخنة داكنة',
            price: '29.00 AED',
            description: 'Rich and creamy dark hot chocolate',
            descriptionAr: 'شوكولاتة ساخنة داكنة غنية وكريمية',
            image: 'images/other/DarkHotChocolateother.png'
        }
    ],

    'desert': [
        { name: 'Cookies', nameAr: 'كوكيز', price: '15 AED', description: 'Freshly baked cookies, crispy and delicious', descriptionAr: 'كوكيز مخبوزة طازجة ومقرمشة', image: 'images/desert/CookiesDESERT.png' },
        { name: 'Pistachio Molten', nameAr: 'بستاشيو مولتن', price: '26 AED', description: 'Warm pistachio molten cake with gooey center', descriptionAr: 'كعكة بستاشيو دافئة مع مركز كريمي', image: 'images/desert/PistachioMoltenDESERT.png' },
        { name: 'San Sebastian', nameAr: 'سان سيباستيان', price: '28 AED', description: 'Traditional Basque cheesecake, creamy and rich', descriptionAr: 'كعكة جبن باسكية تقليدية، كريمية وغنية', image: 'images/desert/SanSebastianDESERT.png' },
        { name: 'Chocolate Molten', nameAr: 'شوكولاتة مولتن', price: '26 AED', description: 'Warm chocolate molten cake with flowing center', descriptionAr: 'كعكة شوكولاتة دافئة مع مركز سائل', image: 'images/desert/ChocolateMoltenDESERT.png' },
        { name: 'E22 Tiramisu', nameAr: 'E22 تيراميسو', price: '15 AED', description: 'Classic Italian tiramisu with coffee and mascarpone', descriptionAr: 'تيراميسو إيطالي كلاسيكي مع القهوة والمسكربون', image: 'images/desert/E22TiramisuDESERT.png' },
        { name: 'Affogato Sandwich', nameAr: 'أفوجاتو ساندويتش', price: '21 AED', description: 'Ice cream sandwich with espresso, indulgent treat', descriptionAr: 'ساندويتش آيس كريم مع إسبريسو، متعة فاخرة', image: 'images/desert/AffogatoSandwichDESERT.png' },
        { name: 'Banana Pudding', nameAr: 'بودينج الموز', price: '29 AED', description: 'Creamy banana pudding with vanilla wafers', descriptionAr: 'بودينج موز كريمي مع رقائق الفانيليا', image: 'images/desert/BananaPuddingDESERT.png' },
        { name: 'Bear Mousse', nameAr: 'موس الدب', price: '27 AED', description: 'Rich chocolate mousse dessert, light and airy', descriptionAr: 'حلوى موس شوكولاتة غنية وخفيفة', image: 'images/desert/BearMousseDESERT.png' },
        { name: 'Latte Pudding', nameAr: 'بودينج اللاتيه', price: '29 AED', description: 'Coffee-flavored pudding with latte essence', descriptionAr: 'بودينج بنكهة القهوة مع جوهر اللاتيه', image: 'images/desert/LattePuddingDESERT.png' },
        { name: 'Coconut Nutella cake', nameAr: 'كعكة جوز الهند والنوتيلا', price: '29 AED', description: 'Decadent cake with coconut and Nutella layers', descriptionAr: 'كعكة فاخرة مع طبقات جوز الهند والنوتيلا', image: 'images/desert/CoconutNutellacakeDESERT.png' }
    ],
    'milkshake-mojito': [
        // Milkshakes
        {
            name: 'Lotus Milkshake',
            nameAr: 'ميلك شيك اللوتس',
            price: '28.00 AED',
            description: 'Delicious Lotus flavored milkshake, creamy and sweet',
            descriptionAr: 'ميلك شيك بنكهة اللوتس لذيذ، كريمي وحلو',
            image: 'images/milkshake/LOTUSMILKSHAKESMilkshakemojito.png'
        },
        {
            name: 'Mango Milkshake',
            nameAr: 'ميلك شيك المانجو',
            price: '31.00 AED',
            description: 'Fresh and fruity mango milkshake',
            descriptionAr: 'ميلك شيك مانجو طازج وفاكهي',
            image: 'images/milkshake/MANGOMILKSHAKESMilkshakemojito.png'
        },
        {
            name: 'Oreo Milkshake',
            nameAr: 'ميلك شيك الأوريو',
            price: '28.00 AED',
            description: 'Classic Oreo milkshake with whipped cream',
            descriptionAr: 'ميلك شيك أوريو كلاسيكي مع كريمة مخفوقة',
            image: 'images/milkshake/OREOMILKSHAKESMilkshakemojito.png'
        },
        {
            name: 'Strawberry Milkshake',
            nameAr: 'ميلك شيك الفراولة',
            price: '31.00 AED',
            description: 'Fresh strawberry milkshake, fruity and refreshing',
            descriptionAr: 'ميلك شيك فراولة طازج، فاكهي ومنعش',
            image: 'images/milkshake/StrawberryMilkshakeMilkshakemojito.png'
        },
        {
            name: 'Matcha Protein Shake',
            nameAr: 'مشروب بروتين ماتشا',
            price: '37.00 AED',
            description: 'Healthy protein shake with matcha flavor',
            descriptionAr: 'مشروب بروتين صحي بنكهة الماتشا',
            image: 'images/milkshake/MATCHAPROTEINSHAKEMilkshakemojito.png'
        },
        {
            name: 'Classic Protein Shake',
            nameAr: 'مشروب بروتين كلاسيكي',
            price: '35.00 AED',
            description: 'Traditional protein shake, smooth and nourishing',
            descriptionAr: 'مشروب بروتين تقليدي، ناعم ومغذي',
            image: 'images/milkshake/CLASSICPROTEINSHAKEMilkshakemojito.png'
        },

            {
        name: 'Vanilla Milkshake',
        nameAr: 'ميلك شيك الفانيليا',
        price: '28.00 AED',
        description: 'Creamy vanilla milkshake, classic and smooth',
        descriptionAr: 'ميلك شيك الفانيليا كريمي وكلاسيكي',
        image: 'images/cold-coffee/VanillaMilkshakeColdCoffee.png'
    },

        // Mojitos
        {
            name: 'Passion Fruit Mojito',
            nameAr: 'موهيتو فواكه العاطفة',
            price: '21.00 AED',
            description: 'Exotic passion fruit mojito, refreshing and sweet',
            descriptionAr: 'موهيتو فواكه العاطفة الغريبة، منعش وحلو',
            image: 'images/mojito/PASSIONFRUITMOJITOMilkshakemojito.png'
        },
        {
            name: 'Strawberry Mojito',
            nameAr: 'موهيتو الفراولة',
            price: '21.00 AED',
            description: 'Sweet and fruity strawberry mojito',
            descriptionAr: 'موهيتو فراولة حلو وفاكهي',
            image: 'images/mojito/STRWBERRYMOJITOMilkshakemojito.png'
        },
        {
            name: 'Classic Mojito',
            nameAr: 'موهيتو كلاسيكي',
            price: '21.00 AED',
            description: 'Traditional mojito with fresh mint and lime',
            descriptionAr: 'موهيتو تقليدي مع النعناع الطازج والليمون',
            image: 'images/mojito/CLASSICMOJITOMilkshakemojito.png'
        },
        {
            name: 'Blueberry Mojito',
            nameAr: 'موهيتو التوت الأزرق',
            price: '21.00 AED',
            description: 'Refreshing blueberry mojito with a fruity twist',
            descriptionAr: 'موهيتو التوت الأزرق المنعش مع لمسة فاكهية',
            image: 'images/mojito/BLUEBERRYMOJITOMilkshakemojito.png'
        },
        {
            name: 'Electronic Mojito',
            nameAr: 'موهيتو إلكتروني',
            price: '21.00 AED',
            description: 'Unique mojito with a modern twist',
            descriptionAr: 'موهيتو فريد مع لمسة عصرية',
            image: 'images/mojito/ELECTRONICMOJITOMilkshakemojito.png'
        }
    ],

    'ice-cream': [
        {
            name: 'ICE CREAM',
            nameAr: 'آيس كريم',
            price: '12.00 AED',
            description: 'Classic ice cream, smooth and creamy',
            descriptionAr: 'آيس كريم كلاسيكي وكريمي',
            image: 'images/ice-cream/ICECREAMIcecream.png'
        },
        {
            name: 'Affogato',
            nameAr: 'أفوغاتو',
            price: '21.00 AED',
            description: 'Vanilla ice cream topped with espresso shot',
            descriptionAr: 'آيس كريم فانيليا مع جرعة من الإسبريسو',
            image: 'images/ice-cream/AffogatoIcecream.png'
        },
        {
            name: 'Triple X',
            nameAr: 'تريبل إكس',
            price: '31.00 AED',
            description: 'Decadent triple flavor ice cream',
            descriptionAr: 'آيس كريم غني بثلاث نكهات مختلفة',
            image: 'images/ice-cream/TripleXIcecream.png'
        },
        {
            name: 'Acai',
            nameAr: 'أساي',
            price: '36.00 AED',
            description: 'Refreshing acai berry ice cream, healthy and fruity',
            descriptionAr: 'آيس كريم توت الأساي منعش، صحي وفاكهي',
            image: 'images/ice-cream/AcaiIcecream.png'
        }
    ],

    'breakfast': [
        {
            name: 'Halloumi Eggs Sandwich',
            nameAr: 'ساندويتش البيض والجبن الحلومي',
            price: '28.00 AED',
            description: 'Hearty sandwich with halloumi cheese and eggs',
            descriptionAr: 'ساندويتش شهي مع جبن الحلومي والبيض',
            image: 'images/breakfast/HalloumiEggsSandwichBreakfast.png'
        },
        {
            name: 'Cheese Croissant',
            nameAr: 'كرواسون بالجبن',
            price: '16.00 AED',
            description: 'Buttery croissant filled with cheese',
            descriptionAr: 'كرواسون زبدي محشو بالجبن',
            image: 'images/breakfast/CheeseCroissantBreakfast.png'
        },
        {
            name: 'Zaatar Croissant',
            nameAr: 'كرواسون بالزعتر',
            price: '15.00 AED',
            description: 'Flaky croissant with classic zaatar filling',
            descriptionAr: 'كرواسون مقرمش محشو بالزعتر الكلاسيكي',
            image: 'images/breakfast/ZaatarCroissantBreakfast.png'
        },
        {
            name: 'Pistachio Croissant',
            nameAr: 'كرواسون بالفستق',
            price: '14.00 AED',
            description: 'Flaky croissant with pistachio filling',
            descriptionAr: 'كرواسون مقرمش محشو بالفستق',
            image: 'images/breakfast/PistachioCroissantBreakfast.png'
        },
        {
            name: 'Chocolate Croissant',
            nameAr: 'كرواسون بالشوكولاتة',
            price: '14.00 AED',
            description: 'Buttery croissant filled with chocolate',
            descriptionAr: 'كرواسون زبدي محشو بالشوكولاتة',
            image: 'images/breakfast/ChocolateCroissantBreakfast.png'
        }
    ],

    'special': [
        {
            name: 'Hibiscus',
            nameAr: 'كركديه',
            price: '25.00 AED',
            description: 'Refreshing hibiscus drink, floral and tangy',
            descriptionAr: 'مشروب كركديه منعش، زهري وحامض قليلاً',
            image: 'images/special/HibiscusSpecial.png'
        },
        {
            name: 'Acai Smoothie',
            nameAr: 'سموذي الأساي',
            price: '34.00 AED',
            description: 'Healthy acai berry smoothie, fruity and refreshing',
            descriptionAr: 'سموذي توت الأساي الصحي، فاكهي ومنعش',
            image: 'images/special/AcaiSmoothieSpecial.png'
        },
        {
            name: 'Pistachio',
            nameAr: 'فستق',
            price: '31.00 AED',
            description: 'Creamy pistachio drink, rich and nutty',
            descriptionAr: 'مشروب الفستق الكريمي، غني ومذاقه مكسرات',
            image: 'images/special/PistachioSpecial.png'
        },
        {
            name: 'Mango & Acai Smoothie',
            nameAr: 'سموذي المانجو والأساي',
            price: '36.00 AED',
            description: 'Tropical mango blended with acai, sweet and healthy',
            descriptionAr: 'سموذي المانجو الاستوائي ممزوج مع الأساي، حلو وصحي',
            image: 'images/special/MangoAcaiSmoothieSpecial.png'
        },
        {
            name: 'E22 Frappe',
            nameAr: 'E22 فرابيه',
            price: '26.00 AED',
            description: 'Iced blended coffee with our signature flavors',
            descriptionAr: 'قهوة مثلجة مخلوطة بنكهاتنا المميزة',
            image: 'images/special/E22FrappeSpecial.png'
        },
        {
            name: 'Matcha Frappe',
            nameAr: 'فرابيه ماتشا',
            price: '29.00 AED',
            description: 'Iced blended matcha with milk, smooth and refreshing',
            descriptionAr: 'فرابيه ماتشا مثلج مع الحليب، سلس ومنعش',
            image: 'images/special/MatchaFrappeSpecial.png'
        },
        {
            name: 'E22 Mocha',
            nameAr: 'E22 موكا',
            price: '26.00 AED',
            description: 'Premium mocha with espresso and dark chocolate',
            descriptionAr: 'موكا فاخر مع الإسبريسو والشوكولاتة الداكنة',
            image: 'images/special/E22MochaSpecial.png'
        }
    ],

    'hot-coffee': [
        {
            name: 'Red Velvet Latte',
            nameAr: 'لاتيه ريد فلفت',
            price: '27.00 AED',
            description: 'Creamy latte with red velvet flavor',
            descriptionAr: 'لاتيه كريمي بنكهة ريد فلفت',
            image: 'images/hot-coffee/RedVelvetLatteHotCoffee.png'
        },
        {
            name: 'Hot Spanish Latte',
            nameAr: 'سبانيش لاتيه ساخن',
            price: '27.00 AED',
            description: 'Espresso with steamed milk and caramel, sweet and smooth',
            descriptionAr: 'إسبريسو مع حليب مبخر والكراميل، حلو وسلس',
            image: 'images/hot-coffee/HotSpanishLatteHotCoffee.png'
        },
        {
            name: 'Latte',
            nameAr: 'لاتيه',
            price: '25.00 AED',
            description: 'Espresso with steamed milk, creamy and smooth',
            descriptionAr: 'إسبريسو مع حليب مبخر وكريمي',
            image: 'images/hot-coffee/LatteHotCoffee.png'
        },
        {
            name: 'Cappuccino',
            nameAr: 'كابتشينو',
            price: '25.00 AED',
            description: 'Equal parts espresso, steamed milk, and foam, perfectly layered',
            descriptionAr: 'أجزاء متساوية من الإسبريسو والحليب المبخر والرغوة، متدرجة بشكل مثالي',
            image: 'images/hot-coffee/CappuccinoHotCoffee.png'
        },
        {
            name: 'Flat White',
            nameAr: 'فلات وايت',
            price: '25.00 AED',
            description: 'Espresso with microfoam milk, smooth and rich',
            descriptionAr: 'إسبريسو مع حليب مخملي، سلس وغني',
            image: 'images/hot-coffee/FlatWhiteHotCoffee.png'
        },
        {
            name: 'Cortado',
            nameAr: 'كورتادو',
            price: '24.00 AED',
            description: 'Espresso with a small amount of steamed milk',
            descriptionAr: 'إسبريسو مع كمية صغيرة من الحليب المبخر',
            image: 'images/hot-coffee/CortadoHotCoffee.png'
        },
        {
            name: 'Piccolo',
            nameAr: 'بيكولو',
            price: '21.00 AED',
            description: 'Small, strong espresso with a touch of milk',
            descriptionAr: 'إسبريسو صغير وقوي مع قليل من الحليب',
            image: 'images/hot-coffee/PiccoloHotCoffee.png'
        },
        {
            name: 'Matcha Latte',
            nameAr: 'لاتيه ماتشا',
            price: '29.00 AED',
            description: 'Iced or hot matcha with steamed milk, smooth and vibrant',
            descriptionAr: 'لاتيه ماتشا ساخن أو مثلج مع الحليب المبخر، سلس ومنعش',
            image: 'images/hot-coffee/MatchaLatteHotCoffee.png'
        }
    ],

'cold-coffee': [
    {
        name: 'Rose Latte',
        nameAr: 'لاتيه الورد',
        price: '27.00 AED',
        description: 'Iced latte rose flavor',
        descriptionAr: 'لاتيه مثلج بنكهات الورد',
        image: 'images/cold-coffee/RoseLatteColdCoffee.png'
    },
    {
        name: 'V60 Cold',
        nameAr: 'V60 بارد',
        price: '31.00 AED',
        description: 'Specialty pour-over coffee served cold',
        descriptionAr: 'قهوة مفلترة مميزة تقدم باردة',
        image: 'images/cold-coffee/V60ColdColdCoffee.png'
    },
    {
        name: 'Ice Americano',
        nameAr: 'أمريكانو مثلج',
        price: '19.00 AED',
        description: 'Espresso over ice with water, refreshing and bold',
        descriptionAr: 'إسبريسو على الثلج مع الماء، منعش وجريء',
        image: 'images/cold-coffee/IceAmericanoColdCoffee.png'
    },
    {
        name: 'The Eagle',
        nameAr: 'ذا إيجل',
        price: '31.00 AED',
        description: 'Signature iced coffee blend with intense flavor',
        descriptionAr: 'خليط القهوة المثلجة المميز بنكهات قوية',
        image: 'images/cold-coffee/TheEagleColdCoffee.png'
    },
    {
        name: 'Crema Brulee',
        nameAr: 'كريما بروليه',
        price: '26.00 AED',
        description: 'Iced coffee with creamy brulee topping, sweet and rich',
        descriptionAr: 'قهوة مثلجة مع طبقة كريمية من البروليه، حلوة وغنية',
        image: 'images/cold-coffee/CremaBruleeColdCoffee.png'
    },
    {
        name: 'Cold Brew',
        nameAr: 'قهوة باردة',
        price: '29.00 AED',
        description: 'Slow-steeped coffee, smooth and less acidic',
        descriptionAr: 'قهوة منقوعة ببطء وأقل حموضة',
        image: 'images/cold-coffee/ColdBrewColdCoffee.png'
    },
    {
        name: 'Ice Latte',
        nameAr: 'لاتيه مثلج',
        price: '25.00 AED',
        description: 'Espresso with cold milk over ice, smooth and creamy',
        descriptionAr: 'إسبريسو مع حليب بارد على الثلج وكريمي',
        image: 'images/cold-coffee/IceLatteColdCoffee.png'
    },
    {
        name: 'Pistachio Latte',
        nameAr: 'لاتيه الفستق',
        price: '27.00 AED',
        description: 'Espresso with pistachio flavor and cold milk',
        descriptionAr: 'لاتيه مع نكهة الفستق وحليب بارد',
        image: 'images/cold-coffee/PistachioLatteColdCoffee.png'
    },
    {
        name: 'Caramel Latte',
        nameAr: 'لاتيه الكراميل',
        price: '27.00 AED',
        description: 'Espresso with caramel syrup and cold milk',
        descriptionAr: 'لاتيه مع شراب الكراميل وحليب بارد',
        image: 'images/cold-coffee/CaramelLatteColdCoffee.png'
    },
    {
        name: 'White Mocha Latte',
        nameAr: 'لاتيه وايت موكا',
        price: '27.00 AED',
        description: 'Espresso with white chocolate and cold milk',
        descriptionAr: 'لاتيه مع الشوكولاتة البيضاء وحليب بارد',
        image: 'images/cold-coffee/WhiteMochaLatteColdCoffee.png'
    },
    {
        name: 'Dates Latte',
        nameAr: 'لاتيه التمر',
        price: '27.00 AED',
        description: 'Espresso with dates syrup and cold milk',
        descriptionAr: 'لاتيه مع شراب التمر وحليب بارد',
        image: 'images/cold-coffee/DatesLatteColdCoffee.png'
    },
    {
        name: 'Spanish Latte',
        nameAr: 'سبانيش لاتيه',
        price: '27.00 AED',
        description: 'Espresso with condensed milk and cold milk over ice',
        descriptionAr: 'لاتيه مع الحليب المكثف وحليب بارد مع الثلج',
        image: 'images/cold-coffee/SpanishLatteColdCoffee.png'
    }
],

'black-coffee': [
    {
        name: 'Double Espresso',
        nameAr: 'إسبريسو مزدوج',
        price: '17.00 AED',
        description: 'Double shot of espresso, extra strong and bold',
        descriptionAr: 'جرعتان من الإسبريسو، قوي جداً وجريء',
        image: 'images/black-coffee/DoubleEspressoBlackCoffee.png'
    },
    {
        name: 'Americano',
        nameAr: 'أمريكانو',
        price: '19.00 AED',
        description: 'Espresso with hot water, smooth and balanced',
        descriptionAr: 'إسبريسو مع ماء ساخن ومتوازن',
        image: 'images/black-coffee/AmericanoBlackCoffee.png'
    },
    {
        name: 'V60',
        nameAr: 'V60',
        price: '31.00 AED',
        description: 'Specialty pour-over coffee with rich aroma',
        descriptionAr: 'قهوة مفلترة مميزة بنكهة غنية وعطرية',
        image: 'images/black-coffee/V60BlackCoffee.png'
    },
    {
        name: 'Chemex',
        nameAr: 'كيمكس',
        price: '31.00 AED',
        description: 'Smooth pour-over coffee brewed in a Chemex',
        descriptionAr: 'قهوة مفلترة سلسة مخمرة بطريقة كيمكس',
        image: 'images/black-coffee/ChemexBlackCoffee.png'
    }
],

'filter-coffee': [
    {
        name: 'V60 Ethiopia',
        nameAr: 'V60 إثيوبيا',
        price: '32.00 AED',
        description: 'Mango, blueberry, dark plum, mandarine',
        descriptionAr: 'مانجو، توت أزرق، برقوق داكن، يوسفي',
        image: 'images/black-coffee/V60BlackCoffee.png'
    },
    {
        name: 'V60 Tabaco',
        nameAr: 'V60 تباكو',
        price: '37.00 AED',
        description: 'Rich and bold tobacco notes',
        descriptionAr: 'نكهات تبغ غنية وجريئة',
        image: 'images/black-coffee/V60BlackCoffee.png'
    },
    {
        name: 'V60 Yemen',
        nameAr: 'V60 اليمن',
        price: '60.00 AED',
        description: 'Strawberry, peach and black tea with bergamot, milk chocolate',
        descriptionAr: 'فراولة، خوخ وشاي أسود مع برغموت، شوكولاتة بالحليب',
        image: 'images/black-coffee/V60BlackCoffee.png'
    },
    {
        name: 'V60 Cheese Cake',
        nameAr: 'V60 تشيز كيك',
        price: '37.00 AED',
        description: 'Creamy cheesecake flavor notes',
        descriptionAr: 'نكهات كعكة الجبن الكريمية',
        image: 'images/black-coffee/V60BlackCoffee.png'
    },
    {
        name: 'V60 Banana Pudding',
        nameAr: 'V60 بودينج الموز',
        price: '37.00 AED',
        description: 'Sweet banana pudding essence',
        descriptionAr: 'جوهر بودينج الموز الحلو',
        image: 'images/black-coffee/V60BlackCoffee.png'
    },
    {
        name: 'V60 Costa Rica',
        nameAr: 'V60 كوستا ريكا',
        price: '37.00 AED',
        description: 'Plum, molasses, cherry, bakers chocolate',
        descriptionAr: 'برقوق، دبس، كرز، شوكولاتة الخباز',
        image: 'images/black-coffee/V60BlackCoffee.png'
    },
    {
        name: 'V60 Coconut X Peach',
        nameAr: 'V60 جوز الهند والخوخ',
        price: '37.00 AED',
        description: 'Sweet, nutty and creamy with tropical essence, hint of peach',
        descriptionAr: 'حلو، مكسراتي وكريمي مع جوهر استوائي، لمسة من الخوخ',
        image: 'images/black-coffee/V60BlackCoffee.png'
    },
    {
        name: 'V60 Colombia',
        nameAr: 'V60 كولومبيا',
        price: '35.00 AED',
        description: 'Peach, cherry, red grapes, dark honey, pineapple',
        descriptionAr: 'خوخ، كرز، عنب أحمر، عسل داكن، أناناس',
        image: 'images/black-coffee/V60BlackCoffee.png'
    }
],

};

const siteBasePath = '/e22/';
const imageBasePath = 'uploads/items/';
const fallbackImage = `${siteBasePath}images/NoImage.png`;

function normalizeImagePath(path) {
    if (!path) return '';
    if (path.startsWith('images/')) {
        return siteBasePath + imageBasePath + path.slice('images/'.length);
    }
    if (!path.includes('/')) {
        return siteBasePath + 'uploads/items/' + path;
    }
    if (path.startsWith('uploads/')) {
        return siteBasePath + path;
    }
    if (path.startsWith('/uploads/')) {
        return siteBasePath + path.replace(/^\/+/, '');
    }
    return path;
}

function normalizeCategoryImagePath(path) {
    if (!path) return '';
    if (!path.includes('/')) {
        return siteBasePath + 'uploads/categories/' + path;
    }
    if (path.startsWith('/uploads/')) {
        return siteBasePath + path.replace(/^\/+/, '');
    }
    if (path.startsWith('uploads/')) {
        return siteBasePath + path;
    }
    if (path.startsWith('images/')) {
        return siteBasePath + 'uploads/categories/' + path.slice('images/'.length);
    }
    return path;
}

function normalizeMenuImagePaths() {
    Object.keys(menuData).forEach(category => {
        menuData[category].forEach(item => {
            item.image = normalizeImagePath(item.image);
        });
    });
}

normalizeMenuImagePaths();

let categoriesData = [];
let categoryNameMap = { en: {}, ar: {} };
const apiEndpoints = {
    categories: 'api/categories.php',
    items: 'api/items.php'
};

// Category titles mapping (fallback for legacy keys)
const categoryTitles = {
    en: {
        'coffee-bottle': 'Coffee Bottle',
        'other': 'Other',
        'desert': 'Dessert',
        'milkshake-mojito': 'Milkshake & Mojito',
        'ice-cream': 'Ice Cream',
        'breakfast': 'Breakfast',
        'special': 'E22 Special',
        'hot-coffee': 'Hot Coffee',
        'cold-coffee': 'Cold Coffee',
        'black-coffee': 'Black Coffee',
        'filter-coffee': 'Filter Coffee'
    },
    ar: {
        'coffee-bottle': 'قهوة في زجاجة',
        'other': 'أخرى',
        'desert': 'حلويات',
        'milkshake-mojito': 'ميلك شيك و موهيتو',
        'ice-cream': 'آيس كريم',
        'breakfast': 'إفطار',
        'special': 'E22 خاص',
        'hot-coffee': 'قهوة ساخنة',
        'cold-coffee': 'قهوة باردة',
        'black-coffee': 'قهوة سوداء',
        'filter-coffee': 'قهوة مُفلترة'
    }
};

function getCategoryTitle(categoryKey) {
    if (categoryNameMap[currentLang] && categoryNameMap[currentLang][categoryKey]) {
        return categoryNameMap[currentLang][categoryKey];
    }
    if (categoryTitles[currentLang] && categoryTitles[currentLang][categoryKey]) {
        return categoryTitles[currentLang][categoryKey];
    }
    return categoryKey;
}

function getItemName(item) {
    if (currentLang === 'ar') {
        return item.nameAr || item.name || '';
    }
    return item.name || item.nameAr || '';
}

function normalizeCategoryKey(value) {
    return String(value);
}

function formatPrice(value) {
    if (value === null || value === undefined || value === '') {
        return '';
    }
    const numeric = Number(value);
    if (Number.isFinite(numeric)) {
        return `${numeric.toFixed(2)} AED`;
    }
    return String(value).trim();
}

function buildCategoryFallbacksFromMenuData() {
    const keys = Object.keys(menuData);
    categoriesData = keys.map(key => ({
        key,
        name: categoryTitles.en[key] || key,
        nameAr: categoryTitles.ar[key] || categoryTitles.en[key] || key,
        image: ''
    }));
    categoryNameMap = { en: {}, ar: {} };
    categoriesData.forEach(category => {
        categoryNameMap.en[category.key] = category.name;
        categoryNameMap.ar[category.key] = category.nameAr;
    });
}

async function loadMenuData() {
    try {
        const [categoriesResponse, itemsResponse] = await Promise.all([
            fetch(apiEndpoints.categories, { headers: { 'Accept': 'application/json' } }),
            fetch(apiEndpoints.items, { headers: { 'Accept': 'application/json' } })
        ]);

        if (!categoriesResponse.ok || !itemsResponse.ok) {
            throw new Error('Failed to fetch menu data');
        }

        const categories = await categoriesResponse.json();
        const items = await itemsResponse.json();

        if (!Array.isArray(categories) || !Array.isArray(items)) {
            throw new Error('Invalid menu data response');
        }

        categoriesData = categories.map(category => ({
            key: normalizeCategoryKey(category.id ?? category.key ?? category.slug ?? category.name),
            name: category.name || category.title || 'Category',
            nameAr: category.name_ar || category.nameAr || category.name || category.title || 'Category',
            image: normalizeCategoryImagePath(category.image || '')
        }));

        categoryNameMap = { en: {}, ar: {} };
        categoriesData.forEach(category => {
            categoryNameMap.en[category.key] = category.name;
            categoryNameMap.ar[category.key] = category.nameAr;
        });

        const grouped = {};
        categoriesData.forEach(category => {
            grouped[category.key] = [];
        });

        items.forEach(item => {
            const categoryKey = normalizeCategoryKey(item.category_id ?? item.categoryId ?? item.category ?? item.category_key);
            if (!grouped[categoryKey]) {
                grouped[categoryKey] = [];
            }
            const priceValue = Number(item.price);
            grouped[categoryKey].push({
                id: item.id,
                name: item.name || '',
                nameAr: item.name_ar || item.nameAr || '',
                price: formatPrice(item.price),
                priceValue: Number.isFinite(priceValue) ? priceValue : undefined,
                description: item.description || '',
                descriptionAr: item.description_ar || item.descriptionAr || '',
                image: normalizeImagePath(item.image || '')
            });
        });

        if (Object.keys(grouped).length > 0) {
            menuData = grouped;
        } else {
            buildCategoryFallbacksFromMenuData();
        }
    } catch (error) {
        console.warn('Menu API unavailable, using fallback data.', error);
        buildCategoryFallbacksFromMenuData();
    }
}

function renderCategoriesNav() {
    const menuCategories = document.getElementById('menuCategories');
    if (!menuCategories) return;

    const categoriesToRender = categoriesData.length > 0
        ? categoriesData
        : Object.keys(menuData).map(key => ({
            key,
            name: categoryTitles.en[key] || key,
            nameAr: categoryTitles.ar[key] || categoryTitles.en[key] || key,
            image: ''
        }));

    if (categoriesData.length === 0) {
        categoriesData = categoriesToRender;
    }

    menuCategories.innerHTML = '';
    categoriesToRender.forEach(category => {
        const link = document.createElement('a');
        link.href = '#';
        link.className = 'menu-item';
        link.setAttribute('data-category', category.key);

        const label = currentLang === 'ar' ? category.nameAr : category.name;
        const categoryImage = category.image
            ? `<img class="menu-category-image" src="${category.image}" alt="${label}" onerror="this.onerror=null;this.src='${fallbackImage}'">`
            : `<img class="menu-category-image" src="${fallbackImage}" alt="${label}">`;
        link.innerHTML = `
            <div class="menu-category-media">
                ${categoryImage}
            </div>
            <div class="menu-category-meta">
                <span class="menu-text">${label}</span>
                <span class="item-count">0</span>
            </div>
        `;

        menuCategories.appendChild(link);
    });
}

// Get DOM elements
const modal = document.getElementById('itemModal');
const modalTitle = document.getElementById('modalCategoryTitle');
const itemsList = document.getElementById('itemsList');
const closeBtn = document.querySelector('.modal-close');
const langSwitcher = document.getElementById('langSwitcher');
const htmlElement = document.documentElement;
const lightbox = document.getElementById('imageLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.querySelector('.lightbox-close');
const searchInput = document.getElementById('searchInput');
const searchClear = document.getElementById('searchClear');

// Initialize language from localStorage or default to English
function initLanguage() {
    const savedLang = localStorage.getItem('language') || 'en';
    setLanguage(savedLang);
}

// Set language function
function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);

    // Update HTML attributes
    htmlElement.lang = lang;
    htmlElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Update language switcher text
    langSwitcher.querySelector('.lang-text').textContent = lang === 'ar' ? 'English' : 'العربية';

    // Update search placeholder
    if (searchInput) {
        const placeholder = lang === 'ar' ? searchInput.getAttribute('data-placeholder-ar') : searchInput.getAttribute('data-placeholder-en');
        searchInput.placeholder = placeholder;
    }

    // Update all translatable elements
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update search placeholders
    if (allItemsSearchInput) {
        const placeholder = lang === 'ar' 
            ? allItemsSearchInput.getAttribute('data-placeholder-ar') 
            : allItemsSearchInput.getAttribute('data-placeholder-en');
        allItemsSearchInput.placeholder = placeholder;
    }
    
    if (viewAllSearchInput) {
        const placeholder = lang === 'ar' 
            ? viewAllSearchInput.getAttribute('data-placeholder-ar') 
            : viewAllSearchInput.getAttribute('data-placeholder-en');
        viewAllSearchInput.placeholder = placeholder;
    }
    
    // Refresh all items view if it's currently shown
    if (allItemsView && allItemsView.style.display !== 'none') {
        displayAllItemsInPage();
    }
    
    // Update sort button text
    updateSortButton();

    // Update menu items text
    updateMenuItemsText();
}

// Get item count for a category
function getCategoryItemCount(category) {
    if (menuData[category] && Array.isArray(menuData[category])) {
        return menuData[category].length;
    }
    return 0;
}

// Update menu items text based on current language
function updateMenuItemsText() {
    document.querySelectorAll('.menu-item').forEach(item => {
        const category = item.getAttribute('data-category');
        const textElement = item.querySelector('.menu-text');
        const countElement = item.querySelector('.item-count');
        if (!textElement || !countElement) return;
        const itemCount = getCategoryItemCount(category);
        const label = getCategoryTitle(category);
        textElement.textContent = label;
        countElement.textContent = itemCount;
    });
}

// Initialize item counts for all menu items
function initializeItemCounts() {
    document.querySelectorAll('.menu-item').forEach(item => {
        const category = item.getAttribute('data-category');
        const countElement = item.querySelector('.item-count');
        if (!countElement) return;
        countElement.textContent = getCategoryItemCount(category);
    });
}

// Language switcher event
langSwitcher.addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
});

// Get all menu items - will be initialized in DOMContentLoaded
let menuItems = null;

// Show modal function
function showModal(category) {
    let items = menuData[category] || [];
    const title = getCategoryTitle(category);

    // Preload images for this category if not already loaded
    items.forEach(item => {
        if (item.image && !imageCache.has(item.image)) {
            preloadImage(item.image);
        }
    });

    // Sort items alphabetically by name
    items = [...items].sort((a, b) => {
        const nameA = currentLang === 'ar' ? (a.nameAr || a.name) : (a.name || a.nameAr);
        const nameB = currentLang === 'ar' ? (b.nameAr || b.name) : (b.name || b.nameAr);
        return nameA.localeCompare(nameB);
    });

    modalTitle.textContent = title;
    itemsList.innerHTML = '';

    if (items.length === 0) {
        const noItemsText = currentLang === 'ar' ? translations.ar.noItems : translations.en.noItems;
        itemsList.innerHTML = `<p class="no-items">${noItemsText}</p>`;
    } else {
        items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'item-row';

            // Get item name based on current language
            const itemName = getItemName(item);

            // Create image element if image exists
            let imageHTML;
            if (item.image) {
                // Use cached image if available for instant display
                const cachedImg = getImage(item.image);
                const imgSrc = cachedImg ? cachedImg.src : item.image;
                imageHTML = `<img src="${imgSrc}" alt="${itemName}" class="item-image clickable-image ${cachedImg ? 'loaded' : 'loading'}" data-image-src="${item.image}" onerror="this.onerror=null;this.src='${fallbackImage}'" onload="this.classList.add('loaded'); this.classList.remove('loading');">`;
            } else {
                imageHTML = '<div class="item-image-placeholder"></div>';
            }

            // Get description based on current language
            const itemDescription = currentLang === 'ar' ? (item.descriptionAr || item.description) : (item.description || item.descriptionAr);

            itemElement.innerHTML = `
                ${imageHTML}
                <div class="item-info">
                    <span class="item-name">${itemName}</span>
                    ${itemDescription ? `<p class="item-description">${itemDescription}</p>` : ''}
                    <span class="item-price">${item.price}</span>
                </div>
            `;
            itemsList.appendChild(itemElement);

            // Add click event to image if it exists
            const imgElement = itemElement.querySelector('.clickable-image');
            if (imgElement) {
                imgElement.addEventListener('click', () => {
                    openLightbox(item.image, itemName);
                });
            }
        });
    }

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal function
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking X
closeBtn.addEventListener('click', closeModal);

// Flag to track if modal was just closed (prevents accidental category opening)
let modalJustClosed = false;

// Close modal when clicking/touching outside (works on both desktop and mobile)
function handleModalOutsideClick(e) {
    // Only process if modal is open
    if (modal.style.display !== 'block') return;
    
    // Check if click/touch is on the modal overlay (not on modal-content or menu items)
    if (e.target === modal) {
        e.preventDefault();
        e.stopPropagation();
        
        // Set flag to prevent accidental menu item clicks
        modalJustClosed = true;
        
        // Close modal
        closeModal();
        
        // Clear flag after a short delay
        setTimeout(() => {
            modalJustClosed = false;
        }, 300);
        
        return false;
    }
}

// Support both click and touch events for mobile compatibility
modal.addEventListener('click', handleModalOutsideClick);
modal.addEventListener('touchend', handleModalOutsideClick);

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (modal.style.display === 'block') {
            closeModal();
        }
        if (lightbox.style.display === 'flex') {
            closeLightbox();
        }
        if (viewAllModal && viewAllModal.style.display === 'block') {
            closeViewAllModal();
        }
    }
});

// Lightbox functions
function openLightbox(imageSrc, imageAlt) {
    lightboxImage.src = imageSrc;
    lightboxImage.alt = imageAlt;
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close lightbox when clicking X
lightboxClose.addEventListener('click', closeLightbox);

// Close lightbox when clicking/touching outside the image (works on both desktop and mobile)
function handleLightboxOutsideClick(e) {
    if (e.target === lightbox) {
        closeLightbox();
    }
}

lightbox.addEventListener('click', handleLightboxOutsideClick);
lightbox.addEventListener('touchend', handleLightboxOutsideClick);

// Search function - searches across all categories
function searchItems(query) {
    if (!query || query.trim() === '') {
        return [];
    }

    const searchTerm = query.toLowerCase().trim();
    const results = [];

    // Search through all categories
    Object.keys(menuData).forEach(category => {
        menuData[category].forEach(item => {
            const nameEn = item.name.toLowerCase();
            const nameAr = item.nameAr ? item.nameAr.toLowerCase() : '';
            const descEn = item.description ? item.description.toLowerCase() : '';
            const descAr = item.descriptionAr ? item.descriptionAr.toLowerCase() : '';

            // Check if search term matches name or description in either language
            if (nameEn.includes(searchTerm) ||
                nameAr.includes(searchTerm) ||
                descEn.includes(searchTerm) ||
                descAr.includes(searchTerm)) {
                results.push({
                    ...item,
                    category: category
                });
            }
        });
    });

    return results;
}

// Show search results in modal
function showSearchResults(query) {
    const results = searchItems(query);
    const title = currentLang === 'ar' ? translations.ar.searchResults : translations.en.searchResults;

    modalTitle.textContent = title;
    itemsList.innerHTML = '';

    if (results.length === 0) {
        const noResultsText = currentLang === 'ar' ? translations.ar.noResults : translations.en.noResults;
        itemsList.innerHTML = `<p class="no-items">${noResultsText}</p>`;
    } else {
        // Sort results alphabetically
        results.sort((a, b) => {
            const nameA = currentLang === 'ar' ? (a.nameAr || a.name) : (a.name || a.nameAr);
            const nameB = currentLang === 'ar' ? (b.nameAr || b.name) : (b.name || b.nameAr);
            return nameA.localeCompare(nameB, currentLang);
        });

        results.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'item-row';

            const itemName = getItemName(item);
            const categoryName = getCategoryTitle(item.category);

            let imageHTML;
            if (item.image) {
                // Use cached image if available for instant display
                const cachedImg = getImage(item.image);
                const imgSrc = cachedImg ? cachedImg.src : item.image;
                imageHTML = `<img src="${imgSrc}" alt="${itemName}" class="item-image clickable-image ${cachedImg ? 'loaded' : 'loading'}" data-image-src="${item.image}" onerror="this.onerror=null;this.src='${fallbackImage}'" onload="this.classList.add('loaded'); this.classList.remove('loading');">`;
            } else {
                imageHTML = '<div class="item-image-placeholder"></div>';
            }

            const itemDescription = currentLang === 'ar' ? (item.descriptionAr || item.description) : (item.description || item.descriptionAr);

            itemElement.innerHTML = `
                ${imageHTML}
                <div class="item-info">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px;">
                        <span class="item-name">${itemName}</span>
                        <span class="item-price">${item.price}</span>
                    </div>
                    <span style="font-size: 0.75rem; color: var(--text-light); opacity: 0.8;">${categoryName}</span>
                    ${itemDescription ? `<p class="item-description">${itemDescription}</p>` : ''}
                </div>
            `;
            itemsList.appendChild(itemElement);

            const imgElement = itemElement.querySelector('.clickable-image');
            if (imgElement) {
                imgElement.addEventListener('click', () => {
                    openLightbox(item.image, itemName);
                });
            }
        });
    }

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Search input event listeners
if (searchInput) {
    let searchTimeout;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();

        // Show/hide clear button
        if (query.length > 0) {
            searchClear.style.display = 'flex';
        } else {
            searchClear.style.display = 'none';
        }

        // Debounce search
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            if (query.length > 0) {
                showSearchResults(query);
            } else {
                // Close modal if search is cleared
                if (modal.style.display === 'block') {
                    closeModal();
                }
            }
        }, 300);
    });

    // Search on Enter key
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = searchInput.value.trim();
            if (query.length > 0) {
                showSearchResults(query);
            }
        }
    });
}

// Clear search button
if (searchClear) {
    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchClear.style.display = 'none';
        if (modal.style.display === 'block') {
            closeModal();
        }
        searchInput.focus();
    });
}

// Image preloading system
const imageCache = new Map();
let imagesPreloaded = false;
let preloadProgress = 0;
let totalImages = 0;

// Collect all image paths from menuData
function getAllImagePaths() {
    const imagePaths = [];
    Object.keys(menuData).forEach(category => {
        menuData[category].forEach(item => {
            if (item.image && !imageCache.has(item.image)) {
                imagePaths.push(item.image);
            }
        });
    });
    // Also add logo image
    if (!imageCache.has('images/e22Logo.png')) {
        imagePaths.push('images/e22Logo.png');
    }
    return imagePaths;
}

// Preload a single image
function preloadImage(src) {
    return new Promise((resolve, reject) => {
        if (imageCache.has(src)) {
            resolve(imageCache.get(src));
            return;
        }

        const img = new Image();
        img.onload = () => {
            imageCache.set(src, img);
            resolve(img);
        };
        img.onerror = () => {
            console.warn(`Failed to preload image: ${src}`);
            resolve(null);
        };
        img.src = src;
    });
}

// Preload all images - non-blocking and fast
function preloadAllImages() {
    if (imagesPreloaded) return;

    const imagePaths = getAllImagePaths();
    totalImages = imagePaths.length;
    preloadProgress = 0;

    // Mark images as loaded immediately for smooth UX (don't wait)
    document.body.classList.add('images-loaded');

    // Preload images in background without blocking
    // Use requestIdleCallback for better performance
    if (window.requestIdleCallback) {
        requestIdleCallback(() => {
            preloadImagesBatch(imagePaths);
        }, { timeout: 500 });
    } else {
        // Fallback for browsers without requestIdleCallback
        setTimeout(() => {
            preloadImagesBatch(imagePaths);
        }, 50);
    }
}

// Preload images in batches without blocking
function preloadImagesBatch(imagePaths) {
    const batchSize = 8; // Larger batches for faster loading
    let index = 0;

    function loadNextBatch() {
        const batch = imagePaths.slice(index, index + batchSize);
        batch.forEach(src => preloadImage(src));
        index += batchSize;

        if (index < imagePaths.length) {
            // Use setTimeout with small delay to avoid blocking
            setTimeout(loadNextBatch, 0);
        } else {
            imagesPreloaded = true;
        }
    }

    loadNextBatch();
}

// Progress tracking functions removed - loading happens silently in background

// Get cached image or preload if not cached
function getImage(src) {
    if (imageCache.has(src)) {
        return imageCache.get(src);
    }
    // If not cached, preload it immediately
    preloadImage(src);
    return null;
}

// Hide page loader quickly
function hidePageLoader() {
    const loader = document.getElementById('pageLoader');
    if (loader) {
        loader.classList.add('hidden');
        // Faster removal - 200ms instead of 500ms
        setTimeout(() => {
            loader.style.display = 'none';
        }, 200);
    }
}

// Phone menu functionality
function initPhoneMenu() {
    const phoneIcon = document.getElementById('phoneIcon');
    const phoneMenu = document.getElementById('phoneMenu');
    
    if (phoneIcon && phoneMenu) {
        // Toggle menu on click
        phoneIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            const isVisible = phoneMenu.style.opacity === '1' || phoneMenu.classList.contains('show');
            if (isVisible) {
                phoneMenu.style.opacity = '0';
                phoneMenu.style.visibility = 'hidden';
                phoneMenu.classList.remove('show');
            } else {
                phoneMenu.style.opacity = '1';
                phoneMenu.style.visibility = 'visible';
                phoneMenu.classList.add('show');
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!phoneIcon.contains(e.target) && !phoneMenu.contains(e.target)) {
                phoneMenu.style.opacity = '0';
                phoneMenu.style.visibility = 'hidden';
                phoneMenu.classList.remove('show');
            }
        });
        
        // Keep menu open on hover for desktop
        phoneIcon.addEventListener('mouseenter', () => {
            phoneMenu.style.opacity = '1';
            phoneMenu.style.visibility = 'visible';
            phoneMenu.classList.add('show');
        });
    }
}

// View Toggle functionality
const categoriesBtn = document.getElementById('categoriesBtn');
const allItemsBtn = document.getElementById('allItemsBtn');
const categoriesView = document.getElementById('categoriesView');
const allItemsView = document.getElementById('allItemsView');
const allItemsGrid = document.getElementById('allItemsGrid');
const allItemsSearchInput = document.getElementById('allItemsSearchInput');
const sortBtn = document.getElementById('sortBtn');
const sortArrow = document.getElementById('sortArrow');

// Sort state
let sortOrder = null; // null = no sort, 'high-to-low' = high to low, 'low-to-high' = low to high

// View All Modal (keep for backward compatibility)
const viewAllModal = document.getElementById('viewAllModal');
const viewAllBtn = document.getElementById('viewAllBtn');
const viewAllClose = document.querySelector('.view-all-close');
const viewAllItemsGrid = document.getElementById('viewAllItemsGrid');
const viewAllSearchInput = document.getElementById('viewAllSearchInput');

// Get all items from all categories
function getAllItems() {
    const allItems = [];
    Object.keys(menuData).forEach(category => {
        menuData[category].forEach(item => {
            allItems.push({
                ...item,
                category: category
            });
        });
    });
    return allItems;
}

// Extract price number from price string (e.g., "32.00 AED" -> 32.00)
function extractPrice(priceString) {
    if (typeof priceString === 'number') {
        return priceString;
    }
    if (typeof priceString !== 'string') {
        return 0;
    }
    const match = priceString.match(/(\d+\.?\d*)/);
    return match ? parseFloat(match[1]) : 0;
}

function getItemPriceValue(item) {
    if (typeof item.priceValue === 'number') {
        return item.priceValue;
    }
    return extractPrice(item.price);
}

// Sort items by price
function sortItemsByPrice(items, order) {
    const sorted = [...items];
    sorted.sort((a, b) => {
        const priceA = getItemPriceValue(a);
        const priceB = getItemPriceValue(b);
        if (order === 'high-to-low') {
            return priceB - priceA; // High to low
        } else {
            return priceA - priceB; // Low to high
        }
    });
    return sorted;
}

// Display all items in grid (for main page)
function displayAllItemsInPage(items = null) {
    if (!allItemsGrid) return;
    
    let itemsToShow = items || getAllItems();
    
    // Apply sorting if active
    if (sortOrder && itemsToShow.length > 0) {
        itemsToShow = sortItemsByPrice(itemsToShow, sortOrder);
    }
    
    allItemsGrid.innerHTML = '';

    if (itemsToShow.length === 0) {
        const noResultsText = currentLang === 'ar' ? translations.ar.noResults : translations.en.noResults;
        allItemsGrid.innerHTML = `<p class="no-items" style="grid-column: 1 / -1; text-align: center; padding: 40px;">${noResultsText}</p>`;
        return;
    }

    itemsToShow.forEach(item => {
        const itemBox = document.createElement('div');
        itemBox.className = 'all-items-item-box';
        
        const itemName = getItemName(item);
        const categoryName = getCategoryTitle(item.category);
        const cachedImg = getImage(item.image);
        const imgSrc = cachedImg ? cachedImg.src : item.image;
        const itemDescription = currentLang === 'ar' ? (item.descriptionAr || item.description) : (item.description || item.descriptionAr);

        itemBox.innerHTML = `
            ${item.image ? `<img src="${imgSrc}" alt="${itemName}" class="all-items-item-image" onerror="this.onerror=null;this.src='${fallbackImage}'">` : ''}
            <div class="all-items-item-category">${categoryName}</div>
            <div class="all-items-item-name">${itemName}</div>
            <div class="all-items-item-price">${item.price}</div>
            ${itemDescription ? `<p class="item-description">${itemDescription}</p>` : ''}
        `;

        // Add click to open lightbox
        if (item.image) {
            const imgElement = itemBox.querySelector('.all-items-item-image');
            if (imgElement) {
                imgElement.addEventListener('click', (e) => {
                    e.stopPropagation();
                    openLightbox(item.image, itemName);
                });
            }
        }

        allItemsGrid.appendChild(itemBox);
    });
}

// Display all items in grid (for modal - keep for backward compatibility)
function displayAllItems(items = null) {
    const itemsToShow = items || getAllItems();
    if (viewAllItemsGrid) {
        viewAllItemsGrid.innerHTML = '';

        if (itemsToShow.length === 0) {
            const noResultsText = currentLang === 'ar' ? translations.ar.noResults : translations.en.noResults;
            viewAllItemsGrid.innerHTML = `<p class="no-items" style="grid-column: 1 / -1; text-align: center; padding: 40px;">${noResultsText}</p>`;
            return;
        }

        itemsToShow.forEach(item => {
            const itemBox = document.createElement('div');
            itemBox.className = 'view-all-item-box';
            
            const itemName = getItemName(item);
            const categoryName = getCategoryTitle(item.category);
            const cachedImg = getImage(item.image);
            const imgSrc = cachedImg ? cachedImg.src : item.image;
        const itemDescription = currentLang === 'ar' ? (item.descriptionAr || item.description) : (item.description || item.descriptionAr);

            itemBox.innerHTML = `
                ${item.image ? `<img src="${imgSrc}" alt="${itemName}" class="view-all-item-image" onerror="this.onerror=null;this.src='${fallbackImage}'">` : ''}
                <div class="view-all-item-category">${categoryName}</div>
                <div class="view-all-item-name">${itemName}</div>
                <div class="view-all-item-price">${item.price}</div>
            ${itemDescription ? `<p class="item-description">${itemDescription}</p>` : ''}
            `;

            // Add click to open lightbox
            if (item.image) {
                const imgElement = itemBox.querySelector('.view-all-item-image');
                if (imgElement) {
                    imgElement.addEventListener('click', (e) => {
                        e.stopPropagation();
                        openLightbox(item.image, itemName);
                    });
                }
            }

            viewAllItemsGrid.appendChild(itemBox);
        });
    }
}

// Search in all items
function searchAllItems(query, target = 'modal') {
    const searchTerm = query ? query.toLowerCase().trim() : '';
    const allItems = getAllItems();
    
    let results = allItems;
    
    if (searchTerm) {
        results = [];
        allItems.forEach(item => {
            const nameEn = item.name.toLowerCase();
            const nameAr = item.nameAr ? item.nameAr.toLowerCase() : '';
            const price = String(item.price || '').toLowerCase();
            
            // Search by name or price
            if (nameEn.includes(searchTerm) ||
                nameAr.includes(searchTerm) ||
                price.includes(searchTerm)) {
                results.push(item);
            }
        });
    }

    if (target === 'page') {
        displayAllItemsInPage(results);
    } else {
        displayAllItems(results);
    }
}

// Toggle sort order
function toggleSort() {
    if (sortOrder === null) {
        sortOrder = 'high-to-low';
    } else if (sortOrder === 'high-to-low') {
        sortOrder = 'low-to-high';
    } else {
        sortOrder = null;
    }
    
    updateSortButton();
    
    // Re-display items with new sort
    const currentSearch = allItemsSearchInput ? allItemsSearchInput.value : '';
    searchAllItems(currentSearch, 'page');
}

// Update sort button appearance
function updateSortButton() {
    if (!sortBtn) return;
    
    if (sortOrder === null) {
        sortBtn.classList.remove('active');
        const sortText = sortBtn.querySelector('.sort-text');
        if (sortText) {
            sortText.textContent = currentLang === 'ar' ? translations.ar.sortByPrice : translations.en.sortByPrice;
        }
    } else if (sortOrder === 'high-to-low') {
        sortBtn.classList.add('active');
        const sortText = sortBtn.querySelector('.sort-text');
        if (sortText) {
            sortText.textContent = currentLang === 'ar' ? translations.ar.sortHighToLow : translations.en.sortHighToLow;
        }
    } else {
        sortBtn.classList.add('active');
        const sortText = sortBtn.querySelector('.sort-text');
        if (sortText) {
            sortText.textContent = currentLang === 'ar' ? translations.ar.sortLowToHigh : translations.en.sortLowToHigh;
        }
    }
}

// Toggle between categories and all items view
function showCategoriesView() {
    if (categoriesBtn) categoriesBtn.classList.add('active');
    if (allItemsBtn) allItemsBtn.classList.remove('active');
    if (categoriesView) {
        categoriesView.classList.remove('hidden');
        categoriesView.style.display = 'block';
    }
    if (allItemsView) {
        allItemsView.classList.remove('show');
        allItemsView.style.display = 'none';
    }
}

function showAllItemsView() {
    if (categoriesBtn) categoriesBtn.classList.remove('active');
    if (allItemsBtn) allItemsBtn.classList.add('active');
    if (categoriesView) {
        categoriesView.classList.add('hidden');
        categoriesView.style.display = 'none';
    }
    if (allItemsView) {
        allItemsView.classList.add('show');
        allItemsView.style.display = 'block';
    }
    // Display all items when switching to this view
    displayAllItemsInPage();
}

// Open view all modal
function openViewAllModal() {
    viewAllModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    displayAllItems();
    if (viewAllSearchInput) {
        viewAllSearchInput.value = '';
    }
}

// Close view all modal
function closeViewAllModal() {
    viewAllModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', async () => {
    initLanguage();
    await loadMenuData();
    renderCategoriesNav();

    // Get all menu items after menu is rendered
    menuItems = document.querySelectorAll('.menu-item');
    
    // Initialize phone menu
    initPhoneMenu();
    
    // Initialize item counts
    initializeItemCounts();
    updateMenuItemsText();
    
    // Track touch events to distinguish between scroll and tap
    const touchData = new Map();
    
    // Add click event to each menu item
    menuItems.forEach(item => {
        // Track touch start for mobile
        item.addEventListener('touchstart', (e) => {
            const touch = e.touches[0];
            touchData.set(item, {
                startX: touch.clientX,
                startY: touch.clientY,
                startTime: Date.now()
            });
        }, { passive: true });
        
        item.addEventListener('click', (e) => {
            // Don't open if modal was just closed
            if (modalJustClosed) {
                e.preventDefault();
                e.stopPropagation();
                return;
            }
            
            e.preventDefault();
            const category = item.getAttribute('data-category');
            showModal(category);
        });
        
        // For touch devices - distinguish between scroll and tap
        item.addEventListener('touchend', (e) => {
            // Don't open if modal was just closed
            if (modalJustClosed) {
                e.preventDefault();
                e.stopPropagation();
                touchData.delete(item);
                return;
            }
            
            const touchInfo = touchData.get(item);
            if (!touchInfo) return;
            
            const touch = e.changedTouches[0];
            const deltaX = Math.abs(touch.clientX - touchInfo.startX);
            const deltaY = Math.abs(touch.clientY - touchInfo.startY);
            const deltaTime = Date.now() - touchInfo.startTime;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            
            // Clear touch data
            touchData.delete(item);
            
            // Only open if it was a tap (not a scroll)
            // Criteria: small movement (< 10px) and short time (< 300ms)
            if (distance < 10 && deltaTime < 300) {
                // Only open if modal is not displayed
                if (modal.style.display !== 'block') {
                    e.preventDefault();
                    e.stopPropagation();
                    const category = item.getAttribute('data-category');
                    showModal(category);
                }
            }
            // If it was a scroll (distance >= 10px or time >= 300ms), do nothing
        });
    });
    
    // Toggle buttons functionality
    if (categoriesBtn) {
        categoriesBtn.addEventListener('click', () => {
            showCategoriesView();
        });
    }
    
    if (allItemsBtn) {
        allItemsBtn.addEventListener('click', () => {
            showAllItemsView();
        });
    }
    
    // Search in all items view (main page)
    if (allItemsSearchInput) {
        let searchTimeout;
        allItemsSearchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                searchAllItems(query, 'page');
            }, 300);
        });
        
        // Update placeholder on language change
        const updateSearchPlaceholder = () => {
            const placeholder = currentLang === 'ar' 
                ? allItemsSearchInput.getAttribute('data-placeholder-ar') 
                : allItemsSearchInput.getAttribute('data-placeholder-en');
            allItemsSearchInput.placeholder = placeholder;
        };
        updateSearchPlaceholder();
    }
    
    // Sort button functionality
    if (sortBtn) {
        sortBtn.addEventListener('click', toggleSort);
        updateSortButton();
    }
    
    // View All Modal functionality (keep for backward compatibility)
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', openViewAllModal);
    }
    
    if (viewAllClose) {
        viewAllClose.addEventListener('click', closeViewAllModal);
    }
    
    // Close view all modal when clicking outside
    if (viewAllModal) {
        viewAllModal.addEventListener('click', (e) => {
            if (e.target === viewAllModal) {
                closeViewAllModal();
            }
        });
    }
    
    // Search in view all modal
    if (viewAllSearchInput) {
        let searchTimeout;
        viewAllSearchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                searchAllItems(query, 'modal');
            }, 300);
        });
        
        // Update placeholder on language change
        const updateModalSearchPlaceholder = () => {
            const placeholder = currentLang === 'ar' 
                ? viewAllSearchInput.getAttribute('data-placeholder-ar') 
                : viewAllSearchInput.getAttribute('data-placeholder-en');
            viewAllSearchInput.placeholder = placeholder;
        };
        updateModalSearchPlaceholder();
    }
    
    // Initialize: show categories view by default
    showCategoriesView();
    
    // Start preloading images immediately
    preloadAllImages();
    
    // Also preload on hover over menu items for even faster response
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const category = item.getAttribute('data-category');
            if (menuData[category]) {
                menuData[category].forEach(itemData => {
                    if (itemData.image && !imageCache.has(itemData.image)) {
                        preloadImage(itemData.image);
                    }
                });
            }
        }, { once: true });
    });
    
    // Hide loader quickly - don't wait for all resources
    // Use DOMContentLoaded which fires earlier than window.load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            // Hide spinner very quickly after DOM is ready
            setTimeout(hidePageLoader, 150);
        });
    } else {
        // DOM is already loaded
        setTimeout(hidePageLoader, 100);
    }
});

const translations = {
    fr: {
        "nav.menu": "La carte",
        "nav.composer": "Composer mon menu",
        "nav.concept": "Notre concept",
        "hero.title": "M'RESTO",
        "hero.subtitle": "Le goût de la générosité.",
        "hero.btn.discover": "Découvrir la carte",
        "hero.btn.compose": "Composer mon menu",
        "menu.title": "Notre carte",
        "drinks.title": "Nos boissons signature",
        "drinks.grenade": "Limonade de grenade",
        "drinks.poire": "Limonade de poire",
        "drinks.raisin": "Limonade de raisin",
        "drinks.feijoa": "Limonade de feijoa",
        "drinks.estragon": "Limonade à l'estragon",
        "drinks.ayran": "Ayran",
        "composer.title": "Composer mon menu",
        "composer.intro": "Personnalisez votre repas selon vos goûts.",
        "composer.future": "Bientôt disponible : personnalisation détaillée des ingrédients.",
        "concept.title": "Notre concept",
        "concept.values": "Nos valeurs",
        "concept.value1": "L'hospitalité",
        "concept.value2": "La qualité",
        "concept.value3": "Les traditions familiales",
        "concept.value4": "L'élégance",
        "concept.value5": "L'accessibilité",
        "footer.copyright": "© 2026 M'RESTO. Tous droits réservés.",
        "btn.select": "Sélectionner",
        "price.solo": "Solo",
        "price.menu": "Menu",
        "skip.video": "Passer",
        "audio.ambient": "Son atmosphérique",
        "audio.voice": "Voix off",
        "voice.unavailable": "Voix française non disponible",
        "voice.loading": "Chargement des voix...",
        "cart.customize": "Personnaliser",
        "cart.cancel": "Annuler",
        "cart.addToCart": "Ajouter au panier",
        "cart.title": "Mon panier",
        "cart.empty": "Votre panier est vide",
        "cart.edit": "Modifier",
        "cart.remove": "Supprimer",
        "cart.clear": "Vider",
        "cart.checkout": "Commander",
        "cart.subtotal": "Sous-total",
        "cart.total": "Total",
        "cart.portions": "Portions",
        "cart.format": "Format",
        "cart.format.solo": "Solo",
        "cart.format.menu": "Menu",
        "cart.bread": "Pain",
        "cart.bread.default": "Choisir le pain",
        "cart.meat": "Viande(s)",
        "cart.variant": "Variante",
        "cart.variant.default": "Choisir la variante",
        "cart.drink": "Boisson",
        "cart.drink.default": "Choisir une boisson",
        "cart.sauces": "Sauces",
        "cart.supplements": "Suppléments",
        "cart.freeSauces": "offertes",
        "cart.extraSauce": "+0,50 €/suppl.",
        "cart.unitPrice": "Prix unitaire",
        "cart.lineTotal": "Total ligne",
        "cart.tiramisuFlavor": "Saveur",
        "cart.tiramisuFlavor.default": "Choisir la saveur",
        "cart.studentMain": "Plat principal",
        "cart.studentMain.default": "Choisir le plat",
        "cart.meatHelp": "Choisir {count} viande(s)",
        "checkout.title": "Finaliser la commande",
        "checkout.summary": "Récapitulatif",
        "checkout.total": "Total",
        "checkout.channelTitle": "Choisir le canal de commande",
        "checkout.telegram": "Commander via Telegram",
        "checkout.telegramDesc": "Pour projet éducatif NurTech",
        "checkout.whatsapp": "Commander via WhatsApp",
        "checkout.whatsappDesc": "Pour futur restaurant réel",
        "checkout.preview": "Message prêt à envoyer",
        "checkout.copy": "Copier",
        "checkout.open": "Ouvrir",
        "checkout.back": "Retour",
        "checkout.copied": "Copié !",
        "checkout.opening": "Ouverture...",
        "cart.clearConfirm": "Vider le panier ?",
        "checkout.error.select_channel": "Veuillez sélectionner un canal",
        "checkout.draft": "Projet de commande (brouillon)",
        "checkout.channelLabel": "Canal",
        "checkout.telegramLabel": "Telegram",
        "checkout.whatsappLabel": "WhatsApp",
        "checkout.date": "Date",
        "checkout.client": "Client",
        "checkout.items": "Articles",
        "checkout.totalLabel": "Total",
        // Payment page
        "payment.title": "Paiement de votre commande",
        "payment.order_ref": "Commande n°",
        "payment.summary": "Récapitulatif",
        "payment.total": "Total",
        "payment.choose_method": "Choisir le mode de paiement",
        "payment.on_site.title": "Paiement sur place",
        "payment.on_site.desc": "Payez par carte ou espèces au comptoir lors du retrait",
        "payment.online.title": "Paiement en ligne / mobile",
        "payment.online.desc": "Carte bancaire, Apple Pay, Google Pay (démo)",
        "payment.future": "Bientôt disponible",
        "payment.demo_mode": "MODE DÉMO",
        "payment.demo_notice": "⚠ Ceci est un mode de démonstration. Aucune transaction réelle ne sera effectuée.",
        "payment.demo_title": "Simulation de paiement en ligne (Démo)",
        "payment.demo_desc": "Choisissez le résultat de la simulation :",
        "payment.demo.success": "✓ Paiement réussi",
        "payment.demo.declined": "✗ Paiement refusé",
        "payment.demo.cancelled": "⊘ Annuler le paiement",
        "payment.on_site.notice_title": "Paiement sur place",
        "payment.on_site.notice_desc": "Votre commande sera transmise à l'équipe. Le paiement sera confirmé par le personnel au comptoir.",
        "payment.on_site.confirm": "Confirmer et envoyer en cuisine",
        "payment.processing": "Traitement en cours...",
        "payment.confirm": "Confirmer le paiement",
        "payment.back": "Retour au panier",
        "payment.retry": "Réessayer",
        "payment.track": "Suivre ma commande",
        "payment.error.no_order": "Aucune commande spécifiée",
        "payment.error.not_found": "Commande non trouvée",
        "payment.error.network": "Erreur de connexion",
        "payment.error.failed": "Erreur lors du paiement",
        "payment.on_site.success_title": "Commande envoyée en cuisine",
        "payment.on_site.success_desc": "Le personnel confirmera votre paiement au comptoir.",
        "payment.demo.success": "Paiement réussi !",
        "payment.demo.success_desc": "Votre commande est confirmée et envoyée en cuisine.",
        "payment.demo.declined_title": "Paiement refusé",
        "payment.demo.declined_desc": "Votre paiement a été refusé. Veuillez réessayer ou choisir un autre mode de paiement.",
        "payment.demo.cancelled_title": "Paiement annulé",
        "payment.demo.cancelled_desc": "Vous avez annulé le paiement. Votre commande n'a pas été envoyée en cuisine.",
        // Track page
        "track.title": "Suivi de votre commande",
        "track.order_ref": "Commande n°",
        "track.timeline": "État de la commande",
        "track.queue": "Votre place dans la file",
        "track.orders_ahead": "commande(s) devant vous",
        "track.estimated_time": "Temps estimé :",
        "track.queue_notice": "Ce temps est approximatif et peut varier selon l'affluence.",
        "track.details": "Détails de la commande",
        "track.share": "Partager",
        "track.share.telegram": "Telegram",
        "track.share.whatsapp": "WhatsApp",
        "track.back_home": "Retour à l'accueil",
        "track.status.awaiting_payment": "En attente de paiement",
        "track.status.payment_confirmed": "Paiement confirmé",
        "track.status.awaiting_preparation": "En attente de préparation",
        "track.status.in_preparation": "En préparation",
        "track.status.ready": "Prête",
        "track.status.collected": "Retirée",
        "track.status.cancelled": "Annulée",
        "track.soon": "Bientôt",
        "track.error.no_order": "Aucune commande spécifiée",
        "track.error.not_found": "Commande non trouvée",
        "track.error.network": "Erreur de connexion",
        // Kitchen page
        "kitchen.title": "Tableau de bord cuisine",
        "kitchen.badge": "PANNEAU CUISINE",
        "kitchen.active_orders": "En cours",
        "kitchen.waiting_orders": "En attente",
        "kitchen.ready_orders": "Prêtes",
        "kitchen.refresh": "Actualiser",
        "kitchen.auto_refresh": "Auto",
        "kitchen.status.awaiting_payment": "En attente de paiement",
        "kitchen.status.payment_confirmed": "Paiement confirmé",
        "kitchen.status.awaiting_preparation": "En attente de préparation",
        "kitchen.status.in_preparation": "En préparation",
        "kitchen.status.ready": "Prête",
        "kitchen.status.collected": "Retirée",
        "kitchen.status.cancelled": "Annulée",
        "kitchen.empty": "Aucune commande",
        "kitchen.detail.customer": "Client",
        "kitchen.detail.instructions": "Instructions spéciales",
        "kitchen.detail.items": "Composition",
        "kitchen.detail.total": "Total",
        "kitchen.adjust_time": "Ajuster le temps :",
        "kitchen.action.start_preparation": "Commencer la préparation",
        "kitchen.action.mark_ready": "Marquer comme prête",
        "kitchen.action.mark_collected": "Marquer comme retirée",
        "kitchen.action.view": "Voir détails",
        "kitchen.payment.on_site": "Sur place",
        "kitchen.payment.online": "En ligne",
        "kitchen.payment.success": "Réussi",
        "kitchen.payment.pending": "En attente",
        "kitchen.payment.declined": "Refusé",
        "kitchen.payment.cancelled": "Annulé",
        "kitchen.customer.anonymous": "Client anonyme"
    },
    en: {
        "nav.menu": "Menu",
        "nav.composer": "Compose your menu",
        "nav.concept": "Our concept",
        "hero.title": "M'RESTO",
        "hero.subtitle": "The taste of generosity.",
        "hero.btn.discover": "Discover the menu",
        "hero.btn.compose": "Compose your menu",
        "menu.title": "Our Menu",
        "drinks.title": "Our Signature Drinks",
        "drinks.grenade": "Pomegranate Lemonade",
        "drinks.poire": "Pear Lemonade",
        "drinks.raisin": "Grape Lemonade",
        "drinks.feijoa": "Feijoa Lemonade",
        "drinks.estragon": "Tarragon Lemonade",
        "drinks.ayran": "Ayran",
        "composer.title": "Compose your menu",
        "composer.intro": "Customize your meal to your taste.",
        "composer.future": "Coming soon: detailed ingredient customization.",
        "concept.title": "Our Concept",
        "concept.values": "Our Values",
        "concept.value1": "Hospitality",
        "concept.value2": "Quality",
        "concept.value3": "Family traditions",
        "concept.value4": "Elegance",
        "concept.value5": "Accessibility",
        "footer.copyright": "© 2026 M'RESTO. All rights reserved.",
        "btn.select": "Select",
        "price.solo": "Solo",
        "price.menu": "Menu",
        "skip.video": "Skip",
        "audio.ambient": "Ambient sound",
        "audio.voice": "Voice over",
        "voice.unavailable": "English voice not available",
        "voice.loading": "Loading voices...",
        "cart.customize": "Customize",
        "cart.cancel": "Cancel",
        "cart.addToCart": "Add to cart",
        "cart.title": "My Cart",
        "cart.empty": "Your cart is empty",
        "cart.edit": "Edit",
        "cart.remove": "Remove",
        "cart.clear": "Clear",
        "cart.checkout": "Checkout",
        "cart.subtotal": "Subtotal",
        "cart.total": "Total",
        "cart.portions": "Portions",
        "cart.format": "Format",
        "cart.format.solo": "Solo",
        "cart.format.menu": "Menu",
        "cart.bread": "Bread",
        "cart.bread.default": "Choose bread",
        "cart.meat": "Meat(s)",
        "cart.variant": "Variant",
        "cart.variant.default": "Choose variant",
        "cart.drink": "Drink",
        "cart.drink.default": "Choose drink",
        "cart.sauces": "Sauces",
        "cart.supplements": "Supplements",
        "cart.freeSauces": "free",
        "cart.extraSauce": "+€0.50/extra",
        "cart.unitPrice": "Unit price",
        "cart.lineTotal": "Line total",
        "cart.tiramisuFlavor": "Flavor",
        "cart.tiramisuFlavor.default": "Choose flavor",
        "cart.studentMain": "Main dish",
        "cart.studentMain.default": "Choose dish",
        "cart.meatHelp": "Choose {count} meat(s)",
        "checkout.title": "Complete Order",
        "checkout.summary": "Summary",
        "checkout.total": "Total",
        "checkout.channelTitle": "Choose order channel",
        "checkout.telegram": "Order via Telegram",
        "checkout.telegramDesc": "For NurTech educational project",
        "checkout.whatsapp": "Order via WhatsApp",
        "checkout.whatsappDesc": "For future real restaurant",
        "checkout.preview": "Message ready to send",
        "checkout.copy": "Copy",
        "checkout.open": "Open",
        "checkout.back": "Back",
        "checkout.copied": "Copied!",
        "checkout.opening": "Opening...",
        "cart.clearConfirm": "Clear cart?",
        "checkout.error.select_channel": "Please select a channel",
        "checkout.draft": "Draft order",
        "checkout.channelLabel": "Channel",
        "checkout.telegramLabel": "Telegram",
        "checkout.whatsappLabel": "WhatsApp",
        "checkout.date": "Date",
        "checkout.client": "Client",
        "checkout.items": "Items",
        "checkout.totalLabel": "Total"
    },
    ru: {
        "nav.menu": "Меню",
        "nav.composer": "Собрать меню",
        "nav.concept": "Концепция",
        "hero.title": "M'RESTO",
        "hero.subtitle": "Вкус щедрости.",
        "hero.btn.discover": "Смотреть меню",
        "hero.btn.compose": "Собрать меню",
        "menu.title": "Наше меню",
        "drinks.title": "Фирменные напитки",
        "drinks.grenade": "Гранатовый лимонад",
        "drinks.poire": "Грушевый лимонад",
        "drinks.raisin": "Виноградный лимонад",
        "drinks.feijoa": "Лимонад фейхоа",
        "drinks.estragon": "Тархун",
        "drinks.ayran": "Айран",
        "composer.title": "Соберите своё меню",
        "composer.intro": "Персонализируйте ваш заказ.",
        "composer.future": "Скоро: подробный выбор ингредиентов.",
        "concept.title": "Наша концепция",
        "concept.values": "Наши ценности",
        "concept.value1": "Гостеприимство",
        "concept.value2": "Качество",
        "concept.value3": "Семейные традиции",
        "concept.value4": "Элегантность",
        "concept.value5": "Доступность",
        "footer.copyright": "© 2026 M'RESTO. Все права защищены.",
        "btn.select": "Выбрать",
        "price.solo": "Соло",
        "price.menu": "Меню",
        "skip.video": "Пропустить",
        "audio.ambient": "Атмосферный звук",
        "audio.voice": "Голосовое сопровождение",
        "voice.unavailable": "Русский голос недоступен",
        "voice.loading": "Загрузка голосов...",
        "cart.customize": "Настроить",
        "cart.cancel": "Отмена",
        "cart.addToCart": "Добавить в корзину",
        "cart.title": "Моя корзина",
        "cart.empty": "Ваша корзина пуста",
        "cart.edit": "Изменить",
        "cart.remove": "Удалить",
        "cart.clear": "Очистить",
        "cart.checkout": "Заказать",
        "cart.subtotal": "Промежуточный итог",
        "cart.total": "Итого",
        "cart.portions": "Порции",
        "cart.format": "Формат",
        "cart.format.solo": "Соло",
        "cart.format.menu": "Меню",
        "cart.bread": "Хлеб",
        "cart.bread.default": "Выбрать хлеб",
        "cart.meat": "Мясо",
        "cart.variant": "Вариант",
        "cart.variant.default": "Выбрать вариант",
        "cart.drink": "Напиток",
        "cart.drink.default": "Выбрать напиток",
        "cart.sauces": "Соусы",
        "cart.supplements": "Добавки",
        "cart.freeSauces": "бесплатно",
        "cart.extraSauce": "+0,50 €/доп.",
        "cart.unitPrice": "Цена за ед.",
        "cart.lineTotal": "Сумма строки",
        "cart.tiramisuFlavor": "Вкус",
        "cart.tiramisuFlavor.default": "Выбрать вкус",
        "cart.studentMain": "Основное блюдо",
        "cart.studentMain.default": "Выбрать блюдо",
        "cart.meatHelp": "Выбрать {count} мясо(а)",
        "checkout.title": "Оформить заказ",
        "checkout.summary": "Сводка",
        "checkout.total": "Итого",
        "checkout.channelTitle": "Выбрать канал заказа",
        "checkout.telegram": "Заказать через Telegram",
        "checkout.telegramDesc": "Для учебного проекта NurTech",
        "checkout.whatsapp": "Заказать через WhatsApp",
        "checkout.whatsappDesc": "Для будущего реального ресторана",
        "checkout.preview": "Сообщение готово к отправке",
        "checkout.copy": "Копировать",
        "checkout.open": "Открыть",
        "checkout.back": "Назад",
        "checkout.copied": "Скопировано!",
        "checkout.opening": "Открытие...",
        "cart.clearConfirm": "Очистить корзину?",
        "checkout.error.select_channel": "Пожалуйста, выберите канал",
        "checkout.draft": "Проект заказа (черновик)",
        "checkout.channelLabel": "Канал",
        "checkout.telegramLabel": "Telegram",
        "checkout.whatsappLabel": "WhatsApp",
        "checkout.date": "Дата",
        "checkout.client": "Клиент",
        "checkout.items": "Позиции",
        "checkout.totalLabel": "Итого",
        // Payment page
        "payment.title": "Оплата заказа",
        "payment.order_ref": "Заказ №",
        "payment.summary": "Сводка",
        "payment.total": "Итого",
        "payment.choose_method": "Выбрать способ оплаты",
        "payment.on_site.title": "Оплата на месте",
        "payment.on_site.desc": "Оплатите картой или наличными при получении",
        "payment.online.title": "Оплата онлайн / мобильная",
        "payment.online.desc": "Банковская карта, Apple Pay, Google Pay (демо)",
        "payment.future": "Скоро доступно",
        "payment.demo_mode": "РЕЖИМ ДЕМО",
        "payment.demo_notice": "⚠ Это демонстрационный режим. Реальных транзакций не будет.",
        "payment.demo_title": "Симуляция онлайн-оплаты (Демо)",
        "payment.demo_desc": "Выберите результат симуляции:",
        "payment.demo.success": "✓ Оплата прошла",
        "payment.demo.declined": "✗ Оплата отклонена",
        "payment.demo.cancelled": "⊘ Отменить оплату",
        "payment.on_site.notice_title": "Оплата на месте",
        "payment.on_site.notice_desc": "Ваш заказ будет передан команде. Оплата подтвердится персоналом при получении.",
        "payment.on_site.confirm": "Подтвердить и отправить на кухню",
        "payment.processing": "Обработка...",
        "payment.confirm": "Подтвердить оплату",
        "payment.back": "Назад в корзину",
        "payment.retry": "Повторить",
        "payment.track": "Отслеживать заказ",
        "payment.error.no_order": "Заказ не указан",
        "payment.error.not_found": "Заказ не найден",
        "payment.error.network": "Ошибка соединения",
        "payment.error.failed": "Ошибка при оплате",
        "payment.on_site.success_title": "Заказ отправлен на кухню",
        "payment.on_site.success_desc": "Персонал подтвердит оплату при получении.",
        "payment.demo.success": "Оплата прошла успешно",
        "payment.demo.success_desc": "Ваш заказ подтвержден и отправлен на кухню.",
        "payment.demo.declined_title": "Оплата отклонена",
        "payment.demo.declined_desc": "Ваша оплата была отклонена. Попробуйте снова или выберите другой способ.",
        "payment.demo.cancelled_title": "Оплата отменена",
        "payment.demo.cancelled_desc": "Вы отменили оплату. Заказ не отправлен на кухню.",
        // Track page
        "track.title": "Отслеживание заказа",
        "track.order_ref": "Заказ №",
        "track.timeline": "Статус заказа",
        "track.queue": "Ваше место в очереди",
        "track.orders_ahead": "заказ(ов) перед вами",
        "track.estimated_time": "Ожидаемое время:",
        "track.queue_notice": "Это приблизительное время, может меняться в зависимости от загрузки.",
        "track.details": "Детали заказа",
        "track.share": "Поделиться",
        "track.share.telegram": "Telegram",
        "track.share.whatsapp": "WhatsApp",
        "track.back_home": "На главную",
        "track.status.awaiting_payment": "Ожидание оплаты",
        "track.status.payment_confirmed": "Оплата подтверждена",
        "track.status.awaiting_preparation": "Ожидает приготовления",
        "track.status.in_preparation": "Готовится",
        "track.status.ready": "Готово",
        "track.status.collected": "Получено",
        "track.status.cancelled": "Отменено",
        "track.soon": "Скоро",
        "track.error.no_order": "Заказ не указан",
        "track.error.not_found": "Заказ не найден",
        "track.error.network": "Ошибка соединения",
        // Kitchen page
        "kitchen.title": "Панель кухни",
        "kitchen.badge": "ПАНЕЛЬ КУХНИ",
        "kitchen.active_orders": "В процессе",
        "kitchen.waiting_orders": "В ожидании",
        "kitchen.ready_orders": "Готовы",
        "kitchen.refresh": "Обновить",
        "kitchen.auto_refresh": "Авто",
        "kitchen.status.awaiting_payment": "Ожидание оплаты",
        "kitchen.status.payment_confirmed": "Оплата подтверждена",
        "kitchen.status.awaiting_preparation": "Ожидает приготовления",
        "kitchen.status.in_preparation": "Готовится",
        "kitchen.status.ready": "Готово",
        "kitchen.status.collected": "Получено",
        "kitchen.status.cancelled": "Отменено",
        "kitchen.empty": "Нет заказов",
        "kitchen.detail.customer": "Клиент",
        "kitchen.detail.instructions": "Особые инструкции",
        "kitchen.detail.items": "Состав",
        "kitchen.detail.total": "Итого",
        "kitchen.adjust_time": "Скорректировать время:",
        "kitchen.action.start_preparation": "Начать приготовление",
        "kitchen.action.mark_ready": "Отметить как готовое",
        "kitchen.action.mark_collected": "Отметить как полученное",
        "kitchen.action.view": "Посмотреть детали",
        "kitchen.payment.on_site": "На месте",
        "kitchen.payment.online": "Онлайн",
        "kitchen.payment.success": "Успешно",
        "kitchen.payment.pending": "В ожидании",
        "kitchen.payment.declined": "Отклонено",
        "kitchen.payment.cancelled": "Отменено",
        "kitchen.customer.anonymous": "Анонимный клиент"
    },
    ar: {
        "nav.menu": "القائمة",
        "nav.composer": "تنسيق وجبتي",
        "nav.concept": "مفهومنا",
        "hero.title": "مستو",
        "hero.subtitle": "مذاق الكرم والضيافة.",
        "hero.btn.discover": "استكشف القائمة",
        "hero.btn.compose": "تنسيق وجبتي",
        "menu.title": "قائمتنا",
        "drinks.title": "مشروباتنا المميزة",
        "drinks.grenade": "ليموناد الرمان",
        "drinks.poire": "ليموناد الإجاص",
        "drinks.raisin": "ليموناد العنب",
        "drinks.feijoa": "ليموناد الفيخويا",
        "drinks.estragon": "ليموناد الطرخون",
        "drinks.ayran": "عييران",
        "composer.title": "تنسيق وجبتي",
        "composer.intro": "خصص وجبتك حسب ذوقك.",
        "composer.future": "قريباً: تخصيص تفصيلي للمكونات.",
        "concept.title": "مفهومنا",
        "concept.values": "قيمنا",
        "concept.value1": "الضيافة",
        "concept.value2": "الجودة",
        "concept.value3": "التقاليد العائلية",
        "concept.value4": "الأناقة",
        "concept.value5": "سهولة الوصول",
        "footer.copyright": "© 2026 M'RESTO. جميع الحقوق محفوظة.",
        "btn.select": "اختيار",
        "price.solo": "فردي",
        "price.menu": "وجبة",
        "skip.video": "تخطي",
        "audio.ambient": "صوت الخلفية",
        "audio.voice": "التعليق الصوتي",
        "voice.unavailable": "الصوت العربي غير متاح",
        "voice.loading": "جاري تحميل الأصوات...",
        "cart.customize": "تخصيص",
        "cart.cancel": "إلغاء",
        "cart.addToCart": "إضافة للسلة",
        "cart.title": "سلة المشتريات",
        "cart.empty": "سلتك فارغة",
        "cart.edit": "تعديل",
        "cart.remove": "حذف",
        "cart.clear": "تفريغ",
        "cart.checkout": "طلب",
        "cart.subtotal": "المجموع الفرعي",
        "cart.total": "الإجمالي",
        "cart.portions": "حصص",
        "cart.format": "الصيغة",
        "cart.format.solo": "فردي",
        "cart.format.menu": "وجبة",
        "cart.bread": "خبز",
        "cart.bread.default": "اختر الخبز",
        "cart.meat": "لحوم",
        "cart.variant": "متغير",
        "cart.variant.default": "اختر المتغير",
        "cart.drink": "مشروب",
        "cart.drink.default": "اختر مشروب",
        "cart.sauces": "صلصات",
        "cart.supplements": "إضافات",
        "cart.freeSauces": "مجانية",
        "cart.extraSauce": "+0,50 €/إضافية",
        "cart.unitPrice": "سعر الوحدة",
        "cart.lineTotal": "إجمالي السطر",
        "cart.tiramisuFlavor": "نكهة",
        "cart.tiramisuFlavor.default": "اختر النكهة",
        "cart.studentMain": "الطبق الرئيسي",
        "cart.studentMain.default": "اختر الطبق",
        "cart.meatHelp": "اختر {count} لحم",
        "checkout.title": "إتمام الطلب",
        "checkout.summary": "ملخص",
        "checkout.total": "الإجمالي",
        "checkout.channelTitle": "اختر قناة الطلب",
        "checkout.telegram": "طلب عبر تيليجرام",
        "checkout.telegramDesc": "لمشروع NurTech التعليمي",
        "checkout.whatsapp": "طلب عبر واتساب",
        "checkout.whatsappDesc": "لمطعم مستقبلي حقيقي",
        "checkout.preview": "رسالة جاهزة للإرسال",
        "checkout.copy": "نسخ",
        "checkout.open": "فتح",
        "checkout.back": "رجوع",
        "checkout.copied": "تم النسخ!",
        "checkout.opening": "جاري الفتح...",
        "cart.clearConfirm": "تفريغ السلة؟",
        "checkout.error.select_channel": "يرجى اختيار قناة",
        "checkout.draft": "مشروع طلب (مسودة)",
        "checkout.channelLabel": "القناة",
        "checkout.telegramLabel": "تيليجرام",
        "checkout.whatsappLabel": "واتساب",
        "checkout.date": "التاريخ",
        "checkout.client": "العميل",
        "checkout.items": "العناصر",
        "checkout.totalLabel": "الإجمالي",
        // Payment page
        "payment.title": "دفع طلبك",
        "payment.order_ref": "طلب رقم",
        "payment.summary": "ملخص",
        "payment.total": "الإجمالي",
        "payment.choose_method": "اختر طريقة الدفع",
        "payment.on_site.title": "الدفع في المطعم",
        "payment.on_site.desc": "ادفع بالبطاقة أو نقداً عند الاستلام",
        "payment.online.title": "الدفع أونلاين / الجوال",
        "payment.online.desc": "بطاقة بنكية، Apple Pay، Google Pay (تجريبي)",
        "payment.future": "متاح قريباً",
        "payment.demo_mode": "وضع تجريبي",
        "payment.demo_notice": "⚠ هذا وضع تجريبي. لن تتم أي معاملة حقيقية.",
        "payment.demo_title": "محاكاة الدفع أونلاين (تجريبي)",
        "payment.demo_desc": "اختر نتيجة المحاكاة:",
        "payment.demo.success": "✓ دفع ناجح",
        "payment.demo.declined": "✗ دفع مرفوض",
        "payment.demo.cancelled": "⊘ إلغاء الدفع",
        "payment.on_site.notice_title": "الدفع في المطعم",
        "payment.on_site.notice_desc": "سيتم إرسال طلبك للفريق. سيتم تأكيد الدفع من قبل الموظفين عند الاستلام.",
        "payment.on_site.confirm": "تأكيد وإرسال للمطبخ",
        "payment.processing": "جاري المعالجة...",
        "payment.confirm": "تأكيد الدفع",
        "payment.back": "العودة للسلة",
        "payment.retry": "إعادة المحاولة",
        "payment.track": "تتبع طلبي",
        "payment.error.no_order": "لم يتم تحديد طلب",
        "payment.error.not_found": "الطلب غير موجود",
        "payment.error.network": "خطأ في الاتصال",
        "payment.error.failed": "خطأ أثناء الدفع",
        "payment.on_site.success_title": "تم إرسال الطلب للمطبخ",
        "payment.on_site.success_desc": "سيؤكد الموظفون دفعك عند الاستلام.",
        "payment.demo.success": "دفع ناجح",
        "payment.demo.success_desc": "تم تأكيد طلبك وإرساله للمطبخ.",
        "payment.demo.declined_title": "الدفع مرفوض",
        "payment.demo.declined_desc": "تم رفض دفعك. يرجى المحاولة مرة أخرى أو اختيار طريقة دفع أخرى.",
        "payment.demo.cancelled_title": "الدفع ملغي",
        "payment.demo.cancelled_desc": "لقد ألغيت الدفع. لم يتم إرسال طلبك للمطبخ.",
        // Track page
        "track.title": "تتبع طلبك",
        "track.order_ref": "طلب رقم",
        "track.timeline": "حالة الطلب",
        "track.queue": "مكانك في الطابور",
        "track.orders_ahead": "طلب(ات) أمامك",
        "track.estimated_time": "الوقت المتوقع:",
        "track.queue_notice": "هذا الوقت تقريبي وقد يتغير حسب الازدحام.",
        "track.details": "تفاصيل الطلب",
        "track.share": "مشاركة",
        "track.share.telegram": "تيليجرام",
        "track.share.whatsapp": "واتساب",
        "track.back_home": "العودة للرئيسية",
        "track.status.awaiting_payment": "بانتظار الدفع",
        "track.status.payment_confirmed": "الدفع مؤكد",
        "track.status.awaiting_preparation": "بانتظار التحضير",
        "track.status.in_preparation": "قيد التحضير",
        "track.status.ready": "جاهز",
        "track.status.collected": "مستلم",
        "track.status.cancelled": "ملغي",
        "track.soon": "قريباً",
        "track.error.no_order": "لم يتم تحديد طلب",
        "track.error.not_found": "الطلب غير موجود",
        "track.error.network": "خطأ في الاتصال",
        // Kitchen page
        "kitchen.title": "لوحة المطبخ",
        "kitchen.badge": "لوحة المطبخ",
        "kitchen.active_orders": "قيد التنفيذ",
        "kitchen.waiting_orders": "في الانتظار",
        "kitchen.ready_orders": "جاهزة",
        "kitchen.refresh": "تحديث",
        "kitchen.auto_refresh": "تلقائي",
        "kitchen.status.awaiting_payment": "بانتظار الدفع",
        "kitchen.status.payment_confirmed": "الدفع مؤكد",
        "kitchen.status.awaiting_preparation": "بانتظار التحضير",
        "kitchen.status.in_preparation": "قيد التحضير",
        "kitchen.status.ready": "جاهز",
        "kitchen.status.collected": "مستلم",
        "kitchen.status.cancelled": "ملغي",
        "kitchen.empty": "لا توجد طلبات",
        "kitchen.detail.customer": "العميل",
        "kitchen.detail.instructions": "تعليمات خاصة",
        "kitchen.detail.items": "التفاصيل",
        "kitchen.detail.total": "الإجمالي",
        "kitchen.adjust_time": "ضبط الوقت:",
        "kitchen.action.start_preparation": "بدء التحضير",
        "kitchen.action.mark_ready": "تحديد كجاهز",
        "kitchen.action.mark_collected": "تحديد كمستلم",
        "kitchen.action.view": "عرض التفاصيل",
        "kitchen.payment.on_site": "في المطعم",
        "kitchen.payment.online": "أونلاين",
        "kitchen.payment.success": "ناجح",
        "kitchen.payment.pending": "بانتظار",
        "kitchen.payment.declined": "مرفوض",
        "kitchen.payment.cancelled": "ملغي",
        "kitchen.customer.anonymous": "عميل مجهول"
    },
    es: {
        "nav.menu": "La carta",
        "nav.composer": "Componer mi menú",
        "nav.concept": "Nuestro concepto",
        "hero.title": "M'RESTO",
        "hero.subtitle": "El sabor de la generosidad.",
        "hero.btn.discover": "Descubrir la carta",
        "hero.btn.compose": "Componer mi menú",
        "menu.title": "Nuestra carta",
        "drinks.title": "Nuestras bebidas especiales",
        "drinks.grenade": "Limonada de granada",
        "drinks.poire": "Limonada de pera",
        "drinks.raisin": "Limonada de uva",
        "drinks.feijoa": "Limonada de feijoa",
        "drinks.estragon": "Limonada de estragón",
        "drinks.ayran": "Ayran",
        "composer.title": "Componer mi menú",
        "composer.intro": "Personaliza tu comida a tu gusto.",
        "composer.future": "Próximamente: personalización detallada de ingredientes.",
        "concept.title": "Nuestro concepto",
        "concept.values": "Nuestros valores",
        "concept.value1": "La hospitalidad",
        "concept.value2": "La calidad",
        "concept.value3": "Las tradiciones familiares",
        "concept.value4": "La elegancia",
        "concept.value5": "La accesibilidad",
        "footer.copyright": "© 2026 M'RESTO. Todos los derechos reservados.",
        "btn.select": "Seleccionar",
        "price.solo": "Solo",
        "price.menu": "Menú",
        "skip.video": "Saltar",
        "audio.ambient": "Sonido ambiente",
        "audio.voice": "Voz en off",
        "voice.unavailable": "Voz en español no disponible",
        "voice.loading": "Cargando voces...",
        "cart.customize": "Personalizar",
        "cart.cancel": "Cancelar",
        "cart.addToCart": "Añadir al carrito",
        "cart.title": "Mi carrito",
        "cart.empty": "Tu carrito está vacío",
        "cart.edit": "Editar",
        "cart.remove": "Eliminar",
        "cart.clear": "Vaciar",
        "cart.checkout": "Pedir",
        "cart.subtotal": "Subtotal",
        "cart.total": "Total",
        "cart.portions": "Porciones",
        "cart.format": "Formato",
        "cart.format.solo": "Solo",
        "cart.format.menu": "Menú",
        "cart.bread": "Pan",
        "cart.bread.default": "Elegir pan",
        "cart.meat": "Carne(s)",
        "cart.variant": "Variante",
        "cart.variant.default": "Elegir variante",
        "cart.drink": "Bebida",
        "cart.drink.default": "Elegir bebida",
        "cart.sauces": "Salsas",
        "cart.supplements": "Suplementos",
        "cart.freeSauces": "gratis",
        "cart.extraSauce": "+0,50 €/extra",
        "cart.unitPrice": "Precio unitario",
        "cart.lineTotal": "Total línea",
        "cart.tiramisuFlavor": "Sabor",
        "cart.tiramisuFlavor.default": "Elegir sabor",
        "cart.studentMain": "Plato principal",
        "cart.studentMain.default": "Elegir plato",
        "cart.meatHelp": "Elegir {count} carne(s)",
        "checkout.title": "Finalizar pedido",
        "checkout.summary": "Resumen",
        "checkout.total": "Total",
        "checkout.channelTitle": "Elegir canal de pedido",
        "checkout.telegram": "Pedir por Telegram",
        "checkout.telegramDesc": "Para proyecto educativo NurTech",
        "checkout.whatsapp": "Pedir por WhatsApp",
        "checkout.whatsappDesc": "Para futuro restaurante real",
        "checkout.preview": "Mensaje listo para enviar",
        "checkout.copy": "Copiar",
        "checkout.open": "Abrir",
        "checkout.back": "Volver",
        "checkout.copied": "¡Copiado!",
        "checkout.opening": "Abriendo...",
        "cart.clearConfirm": "¿Vaciar el carrito?",
        "checkout.error.select_channel": "Por favor seleccione un canal",
        "checkout.draft": "Borrador de pedido",
        "checkout.channelLabel": "Canal",
        "checkout.telegramLabel": "Telegram",
        "checkout.whatsappLabel": "WhatsApp",
        "checkout.date": "Fecha",
        "checkout.client": "Cliente",
        "checkout.items": "Artículos",
        "checkout.totalLabel": "Total",
        // Payment page
        "payment.title": "Pago de su pedido",
        "payment.order_ref": "Pedido n°",
        "payment.summary": "Resumen",
        "payment.total": "Total",
        "payment.choose_method": "Elegir método de pago",
        "payment.on_site.title": "Pago en el local",
        "payment.on_site.desc": "Pague con tarjeta o efectivo en el mostrador al recoger",
        "payment.online.title": "Pago en línea / móvil",
        "payment.online.desc": "Tarjeta bancaria, Apple Pay, Google Pay (demo)",
        "payment.future": "Próximamente disponible",
        "payment.demo_mode": "MODO DEMO",
        "payment.demo_notice": "⚠ Esto es un modo de demostración. No se realizará ninguna transacción real.",
        "payment.demo_title": "Simulación de pago en línea (Demo)",
        "payment.demo_desc": "Elija el resultado de la simulación:",
        "payment.demo.success": "✓ Pago exitoso",
        "payment.demo.declined": "✗ Pago rechazado",
        "payment.demo.cancelled": "⊘ Cancelar pago",
        "payment.on_site.notice_title": "Pago en el local",
        "payment.on_site.notice_desc": "Su pedido será enviado al equipo. El pago será confirmado por el personal en el mostrador.",
        "payment.on_site.confirm": "Confirmar y enviar a cocina",
        "payment.processing": "Procesando...",
        "payment.confirm": "Confirmar pago",
        "payment.back": "Volver al carrito",
        "payment.retry": "Reintentar",
        "payment.track": "Seguir mi pedido",
        "payment.error.no_order": "No se especificó ningún pedido",
        "payment.error.not_found": "Pedido no encontrado",
        "payment.error.network": "Error de conexión",
        "payment.error.failed": "Error durante el pago",
        "payment.on_site.success_title": "Pedido enviado a cocina",
        "payment.on_site.success_desc": "El personal confirmará su pago en el mostrador.",
        "payment.demo.success": "Pago exitoso",
        "payment.demo.success_desc": "Su pedido está confirmado y enviado a cocina.",
        "payment.demo.declined_title": "Pago rechazado",
        "payment.demo.declined_desc": "Su pago ha sido rechazado. Por favor intente de nuevo o elija otro método de pago.",
        "payment.demo.cancelled_title": "Pago cancelado",
        "payment.demo.cancelled_desc": "Usted ha cancelado el pago. Su pedido no ha sido enviado a cocina.",
        // Track page
        "track.title": "Seguimiento de su pedido",
        "track.order_ref": "Pedido n°",
        "track.timeline": "Estado del pedido",
        "track.queue": "Su lugar en la cola",
        "track.orders_ahead": "pedido(s) delante de usted",
        "track.estimated_time": "Tiempo estimado:",
        "track.queue_notice": "Este tiempo es aproximado y puede variar según la afluencia.",
        "track.details": "Detalles del pedido",
        "track.share": "Compartir",
        "track.share.telegram": "Telegram",
        "track.share.whatsapp": "WhatsApp",
        "track.back_home": "Volver al inicio",
        "track.status.awaiting_payment": "Esperando pago",
        "track.status.payment_confirmed": "Pago confirmado",
        "track.status.awaiting_preparation": "Esperando preparación",
        "track.status.in_preparation": "En preparación",
        "track.status.ready": "Listo",
        "track.status.collected": "Recogido",
        "track.status.cancelled": "Cancelado",
        "track.soon": "Pronto",
        "track.error.no_order": "No se especificó ningún pedido",
        "track.error.not_found": "Pedido no encontrado",
        "track.error.network": "Error de conexión",
        // Kitchen page
        "kitchen.title": "Panel de cocina",
        "kitchen.badge": "PANEL DE COCINA",
        "kitchen.active_orders": "En curso",
        "kitchen.waiting_orders": "En espera",
        "kitchen.ready_orders": "Listos",
        "kitchen.refresh": "Actualizar",
        "kitchen.auto_refresh": "Auto",
        "kitchen.status.awaiting_payment": "Esperando pago",
        "kitchen.status.payment_confirmed": "Pago confirmado",
        "kitchen.status.awaiting_preparation": "Esperando preparación",
        "kitchen.status.in_preparation": "En preparación",
        "kitchen.status.ready": "Listo",
        "kitchen.status.collected": "Recogido",
        "kitchen.status.cancelled": "Cancelado",
        "kitchen.empty": "Sin pedidos",
        "kitchen.detail.customer": "Cliente",
        "kitchen.detail.instructions": "Instrucciones especiales",
        "kitchen.detail.items": "Composición",
        "kitchen.detail.total": "Total",
        "kitchen.adjust_time": "Ajustar el tiempo:",
        "kitchen.action.start_preparation": "Iniciar preparación",
        "kitchen.action.mark_ready": "Marcar como listo",
        "kitchen.action.mark_collected": "Marcar como recogido",
        "kitchen.action.view": "Ver detalles",
        "kitchen.payment.on_site": "En el local",
        "kitchen.payment.online": "En línea",
        "kitchen.payment.success": "Exitoso",
        "kitchen.payment.pending": "Pendiente",
        "kitchen.payment.declined": "Rechazado",
        "kitchen.payment.cancelled": "Cancelado",
        "kitchen.customer.anonymous": "Cliente anónimo"
    }
};

// Clearly identify the fictional restaurant as an educational demonstration.
Object.assign(translations.fr, {'footer.education':'Projet pédagogique NurTech — démonstration.'});
Object.assign(translations.en, {'footer.education':'NurTech educational project — demonstration.'});
Object.assign(translations.ru, {'footer.education':'Учебный проект NurTech — демонстрационная версия.'});
Object.assign(translations.ar, {'footer.education':'مشروع تعليمي NurTech — نسخة تجريبية.'});
Object.assign(translations.es, {'footer.education':'Proyecto educativo NurTech — demostración.'});

let menuDb = null;
let currentLang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('mresto_lang') || 'fr';
if (!translations[currentLang]) currentLang = 'fr';

// Currency formatter per locale
function getCurrencyFormatter(lang) {
    const locales = {
        'fr': 'fr-FR',
        'en': 'en-US',
        'ru': 'ru-RU',
        'ar': 'ar-SA',
        'es': 'es-ES'
    };
    return new Intl.NumberFormat(locales[lang] || 'fr-FR', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Speech synthesis setup
let voicesLoaded = false;
let availableVoices = [];
let selectedVoice = null;
let voiceEnabled = localStorage.getItem('mresto_voice_enabled') === 'true';

// Ambient sound setup
const ambientAudio = new Audio('assets/MRESTO-Charcoal-Ambience.wav');
ambientAudio.loop = true;
ambientAudio.volume = 0;
// The new default is sound on, unless the visitor expressly mutes it in this version.
const AMBIENT_PREFERENCE_KEY = 'mresto_ambient_enabled_v2';
let ambientEnabled = localStorage.getItem(AMBIENT_PREFERENCE_KEY) !== 'false';
let ambientTargetVolume = 0.65;
let ambientFadeInterval = null;
let ambientPlaying = false;
let ambientStarting = false;
let ambientRequest = 0;
let isSpeaking = false;

// Video intro management
// Replay on a new homepage load, not on in-page navigation.
let introClosing = false;
let videoIntroTimeout;

async function init() {
    // Initialize video intro
    const videoIntro = document.getElementById('video-intro');
    const introVideo = document.getElementById('intro-video');
    const skipIntroBtn = document.getElementById('skip-intro-btn');

    // Bind sound before waiting for the menu API so it is available during the intro.
    document.getElementById('intro-sound-btn').addEventListener('click', toggleAmbientSound);
    document.getElementById('soundToggle').addEventListener('click', toggleAmbientSound);
    updateAmbientControls();
    // Try automatic audio from the beginning of the intro, when allowed.
    if (ambientEnabled) startAmbientFade(true);
    // Browsers often require a real click or key press before audio playback.
    // Retry on that interaction, except the independent sound controls themselves.
    const resumeAmbientAfterGesture = event => {
        if (!event.isTrusted || !ambientEnabled || ambientPlaying || ambientStarting) return;
        if (event.target instanceof Element && event.target.closest('#soundToggle, #intro-sound-btn')) return;
        startAmbientFade(true);
    };
    document.addEventListener('click', resumeAmbientAfterGesture, true);
    document.addEventListener('keydown', resumeAmbientAfterGesture, true);

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const returningFromOrder = /\/(payment|track|kitchen)\.html(?:[?#]|$)/.test(document.referrer) && document.referrer.startsWith(location.origin + '/');
    if (!returningFromOrder && !prefersReducedMotion) {
        videoIntro.style.display = 'flex';
        const skipText = translations[currentLang]['skip.video'] || 'Passer';
        skipIntroBtn.textContent = skipText;

        // Set up video
        introVideo.addEventListener('ended', handleVideoEnd);
        skipIntroBtn.addEventListener('click', () => {
            if (ambientEnabled && !ambientPlaying && !ambientStarting) startAmbientFade(true);
            skipVideo();
        });

        // Handle video loading error
        introVideo.addEventListener('error', () => {
            console.log('Video failed to load, skipping intro');
            skipVideo();
        });

        // Auto-skip after 6 seconds (reduced from 90s)
        videoIntroTimeout = setTimeout(() => {
            skipVideo();
        }, 6000);
    } else {
        introVideo.pause();
        videoIntro.style.display = 'none';
    }

    // Initialize menu
    try {
        const response = await fetch('/api/menu');
        menuDb = await response.json();
        renderMenu(currentLang);
    } catch (e) {
        console.error("Could not load menu database from ../extracted_menu/:", e);
        try {
            const response = await fetch('./menu_cart_db.json');
            menuDb = await response.json();
            renderMenu(currentLang);
        } catch (e2) {
            console.error("Fallback to ./menu_cart_db.json also failed:", e2);
        }
    }

    setLanguage(currentLang);

    // Load voices for speech synthesis
    loadVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = loadVoices;
    }

    // Event listeners
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.target.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Logo flip - with keyboard support
    const logoFlipper = document.getElementById('logoFlipper');
    if (logoFlipper) {
        logoFlipper.addEventListener('click', toggleLogo);
        // Prevent double toggle on touch
        let lastTouchTime = 0;
        logoFlipper.addEventListener('touchstart', (e) => {
            const now = Date.now();
            if (now - lastTouchTime < 300) {
                e.preventDefault();
                return;
            }
            lastTouchTime = now;
            toggleLogo(e);
        });
        // Keyboard support
        logoFlipper.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleLogo(e);
            }
        });
        // Make it focusable
        logoFlipper.setAttribute('tabindex', '0');
        logoFlipper.setAttribute('role', 'button');
        logoFlipper.setAttribute('aria-label', 'M’RESTO — Merci');
    }

    // 3D Tilt effect for cards
    initTiltEffect();

    // Sound & Voice controls
    const soundToggle = document.getElementById('soundToggle');
    const voiceToggle = document.getElementById('voiceToggle');

    // Restore saved states
    updateAmbientControls();
    if (voiceEnabled) {
        voiceToggle.classList.add('active');
    }

    voiceToggle.addEventListener('click', toggleVoice);
}

function loadVoices() {
    availableVoices = speechSynthesis.getVoices();
    voicesLoaded = true;
    selectBestVoice(currentLang);
}

function selectBestVoice(lang) {
    const langCodes = {
        'fr': ['fr-FR', 'fr'],
        'en': ['en-US', 'en-GB', 'en'],
        'ru': ['ru-RU', 'ru'],
        'ar': ['ar-SA', 'ar-EG', 'ar'],
        'es': ['es-ES', 'es-MX', 'es']
    };

    const preferredCodes = langCodes[lang] || ['fr-FR'];
    
    // Find male voices first
    let voice = null;
    for (const code of preferredCodes) {
        voice = availableVoices.find(v => 
            v.lang.startsWith(code.split('-')[0]) && 
            (v.name.toLowerCase().includes('male') || 
             v.name.toLowerCase().includes('homme') ||
             v.name.toLowerCase().includes('hombre') ||
             v.name.toLowerCase().includes('муж') ||
             v.name.toLowerCase().includes('男'))
        );
        if (voice) break;
    }
    
    // Fallback to any voice of the language
    if (!voice) {
        for (const code of preferredCodes) {
            voice = availableVoices.find(v => v.lang.startsWith(code.split('-')[0]));
            if (voice) break;
        }
    }
    
    selectedVoice = voice;
    return voice !== null;
}

function speak(text, lang) {
    if (!voiceEnabled || !text) return;
    
    // Cancel any ongoing speech
    speechSynthesis.cancel();
    
    const voice = selectBestVoice(lang);
    if (!voice) {
        console.warn('No voice available for language:', lang);
        // Notify user via a subtle UI hint
        showVoiceUnavailable(lang);
        return;
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = selectedVoice;
    utterance.lang = availableVoices.find(v => v === selectedVoice)?.lang || lang;
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Duck ambient sound during speech
    utterance.onstart = () => {
        isSpeaking = true;
        duckAmbientSound(true);
    };
    
    utterance.onend = () => {
        isSpeaking = false;
        duckAmbientSound(false);
    };
    
    utterance.onerror = (e) => {
        isSpeaking = false;
        duckAmbientSound(false);
        console.error('Speech synthesis error:', e);
    };
    
    speechSynthesis.speak(utterance);
}

function showVoiceUnavailable(lang) {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.className = 'voice-notification';
    notification.textContent = translations[lang]['voice.unavailable'] || 'Voice not available';
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(197, 155, 109, 0.95);
        color: var(--dark-graphite);
        padding: 0.8rem 1.5rem;
        border-radius: 4px;
        font-family: 'Cinzel', serif;
        font-size: 0.9rem;
        z-index: 10000;
        animation: slideUp 0.3s ease;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function duckAmbientSound(duck) {
    if (!ambientEnabled) return;
    
    const targetVolume = duck ? ambientTargetVolume * 0.2 : ambientTargetVolume;
    const startVolume = ambientAudio.volume;
    const duration = 500; // ms
    const startTime = Date.now();
    
    if (ambientFadeInterval) clearInterval(ambientFadeInterval);
    
    ambientFadeInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        ambientAudio.volume = startVolume + (targetVolume - startVolume) * eased;
        
        if (progress >= 1) {
            clearInterval(ambientFadeInterval);
            ambientFadeInterval = null;
        }
    }, 16);
}

const ambientButtonText = {
    fr: ['Activer le son', 'Couper le son'],
    en: ['Enable sound', 'Mute sound'],
    ru: ['Включить звук', 'Выключить звук'],
    ar: ['تشغيل الصوت', 'كتم الصوت'],
    es: ['Activar sonido', 'Silenciar sonido']
};

function updateAmbientControls() {
    const on = ambientPlaying && ambientEnabled;
    const label = (ambientButtonText[currentLang] || ambientButtonText.fr)[on ? 1 : 0];
    for (const id of ['soundToggle', 'intro-sound-btn']) {
        const button = document.getElementById(id);
        if (!button) continue;
        button.classList.toggle('active', on);
        button.setAttribute('aria-pressed', String(on));
        button.setAttribute('aria-label', label);
        button.title = label;
    }
    const labelNode = document.getElementById('intro-sound-label');
    if (labelNode) labelNode.textContent = label;
}

function toggleAmbientSound() {
    // When a browser blocks saved autoplay, the next click must retry, not turn off.
    ambientEnabled = !(ambientEnabled && (ambientPlaying || ambientStarting));
    localStorage.setItem(AMBIENT_PREFERENCE_KEY, String(ambientEnabled));
    startAmbientFade(ambientEnabled);
}

function startAmbientFade(fadeIn) {
    const request = ++ambientRequest;
    if (ambientFadeInterval) clearInterval(ambientFadeInterval);
    ambientFadeInterval = null;
    const animate = () => {
        if (request !== ambientRequest) return;
        const target = fadeIn ? (isSpeaking ? ambientTargetVolume * 0.2 : ambientTargetVolume) : 0;
        const initial = ambientAudio.volume, started = Date.now();
        ambientFadeInterval = setInterval(() => {
            const progress = Math.min((Date.now() - started) / 800, 1);
            ambientAudio.volume = initial + (target - initial) * (1 - Math.pow(1 - progress, 3));
            if (progress === 1) {
                clearInterval(ambientFadeInterval);
                ambientFadeInterval = null;
                if (!fadeIn) ambientAudio.pause();
            }
        }, 16);
    };
    if (fadeIn) {
        ambientStarting = true;
        // Call play directly inside the user gesture, before any await.
        ambientAudio.play().then(() => {
            if (request !== ambientRequest) return;
            ambientStarting = false;
            ambientPlaying = true;
            updateAmbientControls();
            animate();
        }).catch(error => {
            if (request !== ambientRequest) return;
            ambientStarting = false;
            ambientPlaying = false;
            ambientAudio.volume = 0;
            updateAmbientControls();
            console.info('Ambient audio unavailable until a user gesture:', error.name);
        });
    } else {
        ambientStarting = false;
        ambientPlaying = false;
        updateAmbientControls();
        animate();
    }
}

function toggleVoice() {
    const voiceToggle = document.getElementById('voiceToggle');
    voiceEnabled = !voiceEnabled;
    localStorage.setItem('mresto_voice_enabled', voiceEnabled);
    
    if (voiceEnabled) {
        voiceToggle.classList.add('active');
        voiceToggle.setAttribute('aria-label', translations[currentLang]['audio.voice'] + ' activé');
    } else {
        voiceToggle.classList.remove('active');
        voiceToggle.setAttribute('aria-label', translations[currentLang]['audio.voice'] + ' désactivé');
        speechSynthesis.cancel();
        isSpeaking = false;
    }
}

function handleVideoEnd() {
    skipVideo();
}

function skipVideo() {
    if (introClosing) return;
    introClosing = true;
    clearTimeout(videoIntroTimeout);
    const videoIntro = document.getElementById('video-intro');
    const introVideo = document.getElementById('intro-video');
    
    // Stop video playback
    introVideo.pause();
    
    // Apply blur effect directly to video
    videoIntro.style.transition = 'opacity 1s ease';
    introVideo.style.transition = 'filter 1s ease';
    introVideo.style.filter = 'blur(20px) brightness(0.3)';
    videoIntro.style.opacity = '0';
    
    setTimeout(() => {
        videoIntro.style.display = 'none';
        introVideo.currentTime = 0;
    }, 1000);
}

function toggleLogo(e) {
    e.preventDefault();
    const logoFlipper = document.getElementById('logoFlipper');
    logoFlipper.classList.toggle('flipped');
}

function initTiltEffect() {
    const tiltCards = document.querySelectorAll('.tilt-card');
    
    tiltCards.forEach(card => {
        // Remove existing listeners to prevent duplicates
        card.removeEventListener('mousemove', handleTilt);
        card.removeEventListener('mouseleave', resetTilt);
        card.removeEventListener('touchmove', handleTouchTilt);
        card.removeEventListener('touchend', resetTilt);
        
        card.addEventListener('mousemove', handleTilt);
        card.addEventListener('mouseleave', resetTilt);
        card.addEventListener('touchmove', handleTouchTilt, { passive: true });
        card.addEventListener('touchend', resetTilt);
    });
}

function handleTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / centerY * -8;
    const rotateY = (x - centerX) / centerX * 8;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    
    // Update mouse position for light effect
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
}

function resetTilt(e) {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
}

function handleTouchTilt(e) {
    if (e.touches.length === 1) {
        const touch = e.touches[0];
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;
        
        // Subtle tilt for mobile
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / centerY * -4;
        const rotateY = (x - centerX) / centerX * 4;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(5px)`;
    }
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('mresto_lang', lang);
    
    const htmlEl = document.documentElement;
    htmlEl.setAttribute('lang', lang);
    if (lang === 'ar') {
        htmlEl.setAttribute('dir', 'rtl');
        document.body.setAttribute('dir', 'rtl');
    } else {
        htmlEl.setAttribute('dir', 'ltr');
        document.body.setAttribute('dir', 'ltr');
    }
    document.body.setAttribute('lang', lang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update skip button text
    const skipBtn = document.getElementById('skip-intro-btn');
    if (skipBtn) {
        skipBtn.textContent = translations[lang]['skip.video'] || 'Passer';
    }

    // Update audio button aria-labels
    const soundToggle = document.getElementById('soundToggle');
    const voiceToggle = document.getElementById('voiceToggle');
    updateAmbientControls();
    if (voiceToggle) voiceToggle.setAttribute('aria-label', translations[lang]['audio.voice']);

    // Update logo aria-label
    const logoFlipper = document.getElementById('logoFlipper');
    if (logoFlipper) {
        logoFlipper.setAttribute('aria-label', 'M’RESTO — Merci');
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key] && !el.querySelector('svg')) {
            if(el.querySelector('span[id]')) {
                const node=[...el.childNodes].find(n=>n.nodeType===3 && n.textContent.trim());
                if(node) node.textContent=' '+translations[lang][key]+' ';
            } else el.textContent = translations[lang][key];
        }
    });

    // Re-select best voice for new language
    selectBestVoice(lang);

    if (menuDb) {
        cart.forEach(item=>{const product=menuDb.categories.flatMap(c=>c.items).find(i=>i.id===item.item_id);if(product) item.item_name=product.name[lang]||product.name.fr;});
        // Keep the accessible names of the featured bottle cards in the same language.
        document.querySelectorAll('.drink-card').forEach(card=>{
            const label=card.querySelector('.drink-name');
            const image=card.querySelector('img');
            if(label && image) image.alt=label.textContent.trim();
        });
        renderMenu(lang);
    }
}

const individualPhotos={frites:'fries.png',kebab_durum:'asset-09.png',limo_grenade:'asset-04.webp',limo_poire:'asset-06.webp',limo_raisin:'asset-03.webp',limo_feijoa:'asset-07.webp',tarkhoun:'asset-05.webp',ayran:'asset-02.webp'};
const menuPhotoSheets=[
    {file:'menu-photography.png',rows:2,items:{cheeseburger:0,burger_new_york:0,tacos_m:1,tacos_l:1,tacos_xl:1,brochette_agneau:2,brochette_poulet:3,dovga_solo:4,plov_solo:5,baklava:6,tiramisu:7}},
    {file:'menu-sandwiches.png',rows:4,items:{kebab_classique:0,kebab_royal:1,maxi_kebab:2,kebab_mini:3,sandwich_americain:4,sandwich_poulet:5,sandwich_kofte:6,sandwich_merguez:7,sandwich_cordon_bleu:8,hamburger:9,double_cheeseburger:10,burger_montagnard:11,burger_signature:12,veggie_burger:13,tacos_oriental:14,menu_etudiant:15}},
    {file:'menu-plates.png',rows:3,items:{assiette_kebab:0,assiette_poulet:1,assiette_kofte:2,assiette_merguez:3,brochette_saumon:4,brochette_legumes:5,assiette_mixte:6,riz_solo:7,riz_menu:7,water:8,canette:9,dovga_pain:10,plov_menu:11,plov_complet:11}}
];
function renderProductPhoto(id,name){
    if(individualPhotos[id])return `<img src="assets/${individualPhotos[id]}" alt="${name}" loading="lazy">`;
    for(const sheet of menuPhotoSheets){
        if(!Object.hasOwn(sheet.items,id))continue;
        const i=sheet.items[id],x=(i%4)*100/3,y=Math.floor(i/4)*100/(sheet.rows-1);
        return `<div class="food-photo" role="img" aria-label="${name}" style="background-image:url('assets/${sheet.file}');background-size:400% ${sheet.rows*100}%;background-position:${x}% ${y}%"></div>`;
    }
    return `<span class="logo-watermark">M'RESTO</span>`;
}
function renderMenu(lang) {
    const container = document.getElementById('menuCategories');
    if (!container || !menuDb) return;

    container.innerHTML = '';

    const currencyFormatter = getCurrencyFormatter(lang);

    menuDb.categories.forEach(category => {
        const catBlock = document.createElement('div');
        catBlock.className = 'category-block';
        if(category.items.some(item=>item.id==='menu_etudiant'))catBlock.id='student-menu';

        const catTitle = document.createElement('h3');
        catTitle.className = 'category-title';
        catTitle.textContent = category.title[lang] || category.title['fr'];
        catBlock.appendChild(catTitle);

        const grid = document.createElement('div');
        grid.className = 'items-grid';

        category.items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'item-card tilt-card';

            const name = item.name[lang] || item.name['fr'];
            const desc = item.desc ? (item.desc[lang] || item.desc['fr']) : '';
            
            let priceHtml = '';
            const soloLabel = translations[lang]['price.solo'] || 'Solo';
            const menuLabel = translations[lang]['price.menu'] || 'Menu';

            if (item.price_solo !== undefined && item.price_menu !== undefined) {
                priceHtml = `
                    <div class="item-prices">
                        <span class="item-price">${soloLabel}: ${currencyFormatter.format(item.price_solo)}</span>
                        <span class="item-price-menu">${menuLabel}: ${currencyFormatter.format(item.price_menu)}</span>
                    </div>
                `;
            } else if (item.price_solo !== undefined) {
                priceHtml = `
                    <div class="item-prices">
                        <span class="item-price">${currencyFormatter.format(item.price_solo)}</span>
                    </div>
                `;
            } else if (item.price !== undefined) {
                priceHtml = `
                    <div class="item-prices">
                        <span class="item-price">${currencyFormatter.format(item.price)}</span>
                    </div>
                `;
            }

            const imageHtml=`<div class="item-image-placeholder">${renderProductPhoto(item.id,name)}</div>`;

            card.innerHTML = `
                ${imageHtml}
                <div class="item-content">
                    <div class="item-header">
                        <span class="item-name">${name}</span>
                        ${priceHtml}
                    </div>
                    <p class="item-desc">${desc}</p>
                    <button class="item-btn">
                        ${translations[lang]['btn.select'] || 'Sélectionner'}
                    </button>
                </div>
            `;
            card.querySelector('.item-btn').addEventListener('click',()=>selectItem(item.id,name));
            grid.appendChild(card);
        });

        catBlock.appendChild(grid);
        container.appendChild(catBlock);
    });

    // Re-initialize tilt effect for new cards
    initTiltEffect();
}

function selectItem(itemId, itemName) {
    openCustomizationModal(itemId, itemName);
}

// ===== CART STATE & PERSISTENCE =====
function restoreCart() {
    try {
        const saved = JSON.parse(localStorage.getItem('mresto_cart') || '[]');
        if (Array.isArray(saved) && saved.every(item => item &&
            typeof item.item_id === 'string' && typeof item.item_name === 'string' &&
            typeof item.unique_key === 'string' && Number.isInteger(item.portions) && item.portions > 0 &&
            Number.isInteger(item.line_total_cents) && item.line_total_cents >= 0 &&
            ['sauces','supplements','meats'].every(key => item[key] == null || Array.isArray(item[key])))) return saved;
    } catch (e) { /* Fall back to an empty cart for damaged storage. */ }
    try { localStorage.removeItem('mresto_cart'); } catch (e) { /* Storage unavailable. */ }
    return [];
}
let cart = restoreCart();
let currentCustomizationItem = null;
let selectedChannel = null;
let drinksList = [];
let saucesList = [];
let supplementsList = [];

// ===== API FUNCTIONS =====
async function apiValidateItem(itemData) {
    try {
        const res = await fetch('/api/validate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(itemData)
        });
        return await res.json();
    } catch (e) {
        console.error('API validate error:', e);
        return { success: false, error: 'API_ERROR', total_cents: 0 };
    }
}

async function apiCalculateCart(items) {
    try {
        const res = await fetch('/api/calculate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ items })
        });
        return await res.json();
    } catch (e) {
        console.error('API calculate error:', e);
        return { success: false, error: 'API_ERROR', grand_total_cents: 0, items: [] };
    }
}

async function apiGetErrorMessage(code, lang) {
    try {
        const res = await fetch(`/api/error_message?code=${code}&lang=${lang}`);
        const data = await res.json();
        return data;
    } catch (e) {
        return translations[lang]?.[code] || code;
    }
}

async function apiGetDrinks() {
    try {
        const res = await fetch('/api/drinks');
        drinksList = await res.json();
        return drinksList;
    } catch (e) {
        console.error('API drinks error:', e);
        return [];
    }
}

async function apiGetSauces() {
    try {
        const res = await fetch('/api/sauces');
        saucesList = await res.json();
        return saucesList;
    } catch (e) {
        console.error('API sauces error:', e);
        return [];
    }
}

async function apiGetSupplements() {
    try {
        const res = await fetch('/api/supplements');
        supplementsList = await res.json();
        return supplementsList;
    } catch (e) {
        console.error('API supplements error:', e);
        return [];
    }
}

async function apiGetBreadOptions(itemId) {
    try {
        const res = await fetch(`/api/bread_options?item_id=${itemId}`);
        return await res.json();
    } catch (e) {
        return { allowed: [], default: null, forbidden: [] };
    }
}

async function apiGetMeatOptions(itemId) {
    try {
        const res = await fetch(`/api/meat_options?item_id=${itemId}`);
        return await res.json();
    } catch (e) {
        return { allowed: [], required_count: 0 };
    }
}

async function apiGetVariants(itemId) {
    try {
        const res = await fetch(`/api/variants?item_id=${itemId}`);
        return await res.json();
    } catch (e) {
        return { field: null, options: [], required: false };
    }
}

async function apiGetTiramisuFlavors() {
    try {
        const res = await fetch('/api/tiramisu_flavors');
        return await res.json();
    } catch (e) {
        return [];
    }
}

async function apiGetStudentMenu() {
    try {
        const res = await fetch('/api/student_menu');
        return await res.json();
    } catch (e) {
        return { eligible_main_dishes: [] };
    }
}

// ===== CUSTOMIZATION MODAL =====
async function openCustomizationModal(itemId, itemName) {
    editingCartKey=null;
    currentCustomizationItem = { itemId, itemName };
    
    // Load reference data
    await Promise.all([apiGetDrinks(), apiGetSauces(), apiGetSupplements()]);
    
    // Get item-specific options
    const [breadData, meatData, variantData, tiramisuData, studentData] = await Promise.all([
        apiGetBreadOptions(itemId),
        apiGetMeatOptions(itemId),
        apiGetVariants(itemId),
        apiGetTiramisuFlavors(),
        apiGetStudentMenu()
    ]);
    
    // Populate form
    populateCustomizationForm(itemId, itemName, breadData, meatData, variantData, tiramisuData, studentData);
    
    // Show modal
    const modal = document.getElementById('cartModal');
    modal.classList.add('active');
    modal.querySelector('.modal-container').scrollTop = 0;
    document.getElementById('customizationForm').scrollTop = 0;
    document.body.style.overflow = 'hidden';
    
    // Focus first input
    setTimeout(() => {
        const firstInput = modal.querySelector('button.modal-close');
        if (firstInput) firstInput.focus({preventScroll:true});
    }, 100);
    
    // Initial price calculation
    updateCustomizationPrice();
}

const drinkVariantLabels = {
    coca:{fr:'Coca-Cola',en:'Coca-Cola',es:'Coca-Cola',ar:'كوكا كولا',ru:'Кока-Кола'},
    fanta:{fr:'Fanta',en:'Fanta',es:'Fanta',ar:'فانتا',ru:'Фанта'},
    oasis:{fr:'Oasis',en:'Oasis',es:'Oasis',ar:'أواسيس',ru:'Оазис'},
    ice_tea:{fr:'Ice Tea',en:'Ice Tea',es:'Ice Tea',ar:'شاي مثلج',ru:'Холодный чай'},
    sprite:{fr:'Sprite',en:'Sprite',es:'Sprite',ar:'سبرايت',ru:'Спрайт'},
    still:{fr:'Eau plate',en:'Still water',es:'Agua sin gas',ar:'ماء غير غازي',ru:'Вода без газа'},
    sparkling:{fr:'Eau gazeuse',en:'Sparkling water',es:'Agua con gas',ar:'ماء غازي',ru:'Газированная вода'}
};
const drinkVariants={canette:['coca','fanta','oasis','ice_tea','sprite'],water:['still','sparkling']};
const getDrinkVariantName=(id,lang=currentLang)=>drinkVariantLabels[id]?.[lang] || '';

function getIncludedFries(itemId, format) {
    const config=menuDb?.meta?.fries;
    if(!config) return [];
    const item=menuDb.categories.flatMap(c=>c.items).find(i=>i.id===itemId);
    const types=[];
    if(config.in_filling.includes(itemId)) types.push('filling');
    if(config.as_side.includes(itemId) || (config.menu_side && format==='menu' && item?.price_menu!==undefined)) types.push('side');
    return types.map(type=>({type,label:config.labels[type][currentLang]||config.labels[type].fr}));
}
function showIncludedFries(data) {
    const help=document.getElementById('friesIncludedHelp');
    if(!help) return;
    const included=getIncludedFries(data.item_id,data.format);
    help.hidden=!included.length;
    help.textContent=included.map(f=>f.label).join(' · ');
}
function populateCustomizationForm(itemId, itemName, breadData, meatData, variantData, tiramisuData, studentData) {
    const form = document.getElementById('customizationForm');
    const lang = currentLang;
    const t = translations[lang];
    
    // Set hidden fields
    form.reset();
    form.querySelectorAll('input[type=checkbox]').forEach(e => e.checked=false);
    document.getElementById('customItemId').value = itemId;
    document.getElementById('customItemName').value = itemName;
    document.getElementById('cartModalTitle').textContent = `${t['cart.customize']}: ${itemName}`;
    
    // Reset all groups to hidden
    document.querySelectorAll('#customizationForm .form-group').forEach(g => g.classList.add('hidden'));
    document.getElementById('customError').classList.add('hidden');
    
    // Always show format and portions
    document.getElementById('formatGroup').classList.remove('hidden');
    document.getElementById('portionsGroup').classList.remove('hidden');
    
    // Format radios - check if item supports menu
    const item = menuDb.categories.flatMap(c => c.items).find(i => i.id === itemId);
    const inherentMenu = ['plov_menu','plov_complet','riz_menu','menu_etudiant'].includes(itemId);
    const hasMenu = item && item.price_menu !== undefined;
    const formatMenuRadio = form.querySelector('input[name="format"][value="menu"]');
    const formatSoloRadio = form.querySelector('input[name="format"][value="solo"]');
    
    if (hasMenu) {
        formatMenuRadio.disabled = false;
        formatMenuRadio.parentElement.style.opacity = '1';
    } else {
        formatMenuRadio.disabled = true;
        formatMenuRadio.parentElement.style.opacity = '0.5';
        formatSoloRadio.checked = true;
    }
    
    if(inherentMenu) {
        formatMenuRadio.disabled=false;
        formatMenuRadio.checked=true;
        formatSoloRadio.disabled=true;
        formatMenuRadio.parentElement.style.opacity='1';
    } else {
        formatSoloRadio.disabled=false;
        formatSoloRadio.checked=true;
    }
    // Bread selection
    if (breadData.allowed.length > 0) {
        const select = document.getElementById('breadSelect');
        select.innerHTML = `<option value="" data-i18n="cart.bread.default">${t['cart.bread.default']}</option>`;
        breadData.allowed.forEach(b => {
            const opt = document.createElement('option');
            opt.value = b.id;
            opt.textContent = b.name[lang] || b.name.fr;
            if (b.id === breadData.default) opt.selected = true;
            select.appendChild(opt);
        });
        document.getElementById('breadGroup').classList.remove('hidden');
    }
    
    // Meat selection (tacos)
    if (meatData.allowed.length > 0) {
        const container = document.getElementById('meatOptions');
        container.innerHTML = '';
        const required = meatData.required_count;
        const flexibleMeatHelp = {
            fr: 'Au moins {count} viande(s), incluse(s) dans le prix. Chaque viande différente en plus : +{price}.',
            en: 'Choose at least {count} meat type(s), included in the price. Each additional type: +{price}.',
            ru: 'Выберите минимум {count} вид(а) мяса, включённых в цену. Каждый дополнительный вид: +{price}.',
            ar: 'اختر {count} من أنواع اللحوم على الأقل، مشمولة في السعر. كل نوع إضافي: +{price}.',
            es: 'Elige al menos {count} tipo(s) de carne incluido(s). Cada tipo adicional: +{price}.'
        };
        const fee = meatData.extra_meat_price_cents;
        document.getElementById('meatHelp').textContent = Number.isInteger(fee)
            ? (flexibleMeatHelp[lang] || flexibleMeatHelp.fr).replace('{count}', required).replace('{price}', getCurrencyFormatter(lang).format(fee / 100))
            : (t['cart.meatHelp'] || 'Choisir {count} viande(s)').replace('{count}', required);
        
        meatData.allowed.forEach(m => {
            const label = document.createElement('label');
            label.className = 'checkbox-label';
            label.innerHTML = `
                <input type="checkbox" name="meats" value="${m.id}">
                <span>${m.name[lang] || m.name.fr}</span>
            `;
            container.appendChild(label);
        });
        document.getElementById('meatGroup').classList.remove('hidden');
    }
    
    // Mandatory variant
    if (variantData.options.length > 0 && itemId !== 'tiramisu') {
        const select = document.getElementById('variantSelect');
        select.name = variantData.field || 'variant';
        select.innerHTML = `<option value="" data-i18n="cart.variant.default">${t['cart.variant.default']}</option>`;
        variantData.options.forEach(v => {
            const opt = document.createElement('option');
            opt.value = v.id;
            opt.textContent = v.name[lang] || v.name.fr;
            select.appendChild(opt);
        });
        document.getElementById('variantGroup').classList.remove('hidden');
    }
    
    // Drink selection (for Menu format)
    const drinkSelect = document.getElementById('drinkSelect');
    drinkSelect.innerHTML = `<option value="" data-i18n="cart.drink.default">${t['cart.drink.default']}</option>`;
    const standaloneDrink = Object.hasOwn(drinkVariants,itemId);
    drinksList.filter(d => standaloneDrink ? d.id===itemId : (itemId==='menu_etudiant' || ['canette','water'].includes(d.id))).forEach(d => {
        const variants=drinkVariants[d.id] || [null];
        variants.forEach(variant=>{
            const opt=document.createElement('option');
            opt.value=variant?`${d.id}:${variant}`:d.id;
            opt.textContent=variant?`${getDrinkVariantName(variant,lang)} (${d.id==='canette'?'33':'50'} cl)`:(d.name[lang] || d.name.fr);
            if(itemId==='menu_etudiant' && !['canette','water'].includes(d.id)) opt.textContent+=` (+${getCurrencyFormatter(lang).format(1)})`;
            drinkSelect.appendChild(opt);
        });
    });
    document.getElementById('drinkGroup').classList.toggle('hidden', !(standaloneDrink || inherentMenu || formatMenuRadio.checked));
    // Show/hide based on format
    const formatRadios = form.querySelectorAll('input[name="format"]');
    formatRadios.forEach(r => {
        r.onchange = () => {
            document.getElementById('drinkGroup').classList.toggle('hidden', r.value !== 'menu');
            updateCustomizationPrice();
            updateI18n();
        };
    });
    
    // Sauces
    const saucesContainer = document.getElementById('saucesOptions');
    saucesContainer.innerHTML = '';
    const freeCount = menuDb.meta.free_sauces_count || 2;
    document.getElementById('saucesHelp').textContent = 
        `${t['cart.freeSauces'] || 'offertes'}: ${freeCount}, ${t['cart.extraSauce'] || '+0,50 €/suppl.'}`;
    
    saucesList.forEach(s => {
        const label = document.createElement('label');
        label.className = 'checkbox-label';
        label.innerHTML = `
            <input type="checkbox" name="sauces" value="${s.id}">
            <span>${s.name[lang] || s.name.fr}</span>
        `;
        saucesContainer.appendChild(label);
    });
    if(!['baklava','tiramisu','canette','water','ayran','tarkhoun','limo_poire','limo_grenade','limo_raisin','limo_feijoa'].includes(itemId)) document.getElementById('saucesGroup').classList.remove('hidden');
    
    // Supplements
    const supplementsContainer = document.getElementById('supplementsOptions');
    supplementsContainer.innerHTML = '';
    supplementsList.filter(s=>!s.ineligible_items?.includes(itemId)).forEach(s => {
        const label = document.createElement('label');
        label.className = 'checkbox-label';
        const priceCents = Math.round(s.price * 100);
        const priceStr = getCurrencyFormatter(lang).format(priceCents / 100);
        label.innerHTML = `
            <input type="checkbox" name="supplements" value="${s.id}">
            <span>${s.name[lang] || s.name.fr} (${priceStr})</span>
        `;
        supplementsContainer.appendChild(label);
    });
    if(!['baklava','tiramisu','canette','water','ayran','tarkhoun','limo_poire','limo_grenade','limo_raisin','limo_feijoa'].includes(itemId)) document.getElementById('supplementsGroup').classList.remove('hidden');
    const noOnionsLabel = document.getElementById('noOnionsLabel');
    const noOnionsCheck = document.getElementById('noOnionsCheck');
    const noOnionsExcluded = ['baklava','tiramisu','canette','water','ayran','tarkhoun','limo_poire','limo_grenade','limo_raisin','limo_feijoa','frites','dovga_solo','dovga_pain'];
    if (noOnionsLabel && noOnionsCheck) {
        noOnionsCheck.checked = false;
        noOnionsLabel.hidden = noOnionsExcluded.includes(itemId);
    }
    
    // Tiramisu flavor
    if (itemId === 'tiramisu' && tiramisuData.length > 0) {
        const select = document.getElementById('tiramisuFlavor');
        select.innerHTML = `<option value="" data-i18n="cart.tiramisuFlavor.default">${t['cart.tiramisuFlavor.default']}</option>`;
        tiramisuData.forEach(f => {
            const opt = document.createElement('option');
            opt.value = f.id;
            opt.textContent = f.name[lang] || f.name.fr;
            select.appendChild(opt);
        });
        document.getElementById('tiramisuGroup').classList.remove('hidden');
    }
    
    // Student menu main dish
    if (itemId === 'menu_etudiant' && studentData.eligible_main_dishes.length > 0) {
        const select = document.getElementById('studentMainDish');
        select.innerHTML = `<option value="" data-i18n="cart.studentMain.default">${t['cart.studentMain.default']}</option>`;
        studentData.eligible_main_dishes.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d.id;
            opt.textContent = d.name[lang] || d.name.fr;
            select.appendChild(opt);
        });
        document.getElementById('studentGroup').classList.remove('hidden');
    }
    
    // Update i18n for new elements
    updateI18n();
    
    // Add change listeners for real-time price
    form.querySelectorAll('input, select').forEach(el => {
        el.onchange = () => {
            if (el.name === 'format') {
                document.getElementById('drinkGroup').classList.toggle('hidden', el.value !== 'menu' && !inherentMenu && !standaloneDrink);
                if(el.value==='solo' && !inherentMenu && !standaloneDrink) drinkSelect.value='';
            }
            updateCustomizationPrice();
        };
        el.oninput = updateCustomizationPrice;
    });
}

let customizationPriceRequest = 0;
async function updateCustomizationPrice() {
    const form = document.getElementById('customizationForm');
    if (!form || !currentCustomizationItem) return;
    
    const requestId = ++customizationPriceRequest;
    const itemData = getCustomizationFormData();
    showIncludedFries(itemData);
    if(Object.hasOwn(drinkVariants,itemData.item_id) && !itemData.drink_variant) {
        document.getElementById('customError').textContent=translations[currentLang]['cart.drink.default'];
        document.getElementById('customError').classList.remove('hidden');
        document.getElementById('customUnitPrice').textContent='--';
        document.getElementById('customLineTotal').textContent='--';
        return;
    }
    const result = await apiValidateItem(itemData);
    if (requestId !== customizationPriceRequest) return;
    
    const formatter = getCurrencyFormatter(currentLang);
    
    if (result.success) {
        document.getElementById('customUnitPrice').textContent = formatter.format(result.total_cents / 100 / (itemData.portions || 1));
        document.getElementById('customLineTotal').textContent = formatter.format(result.total_cents / 100);
        document.getElementById('customError').classList.add('hidden');
    } else {
        document.getElementById('customUnitPrice').textContent = '--';
        document.getElementById('customLineTotal').textContent = '--';
        const errorMsg = await apiGetErrorMessage(result.error, currentLang);
        if (requestId !== customizationPriceRequest) return;
        document.getElementById('customError').textContent = errorMsg;
        document.getElementById('customError').classList.remove('hidden');
    }
}

function getCustomizationFormData() {
    const form = document.getElementById('customizationForm');
    const formData = new FormData(form);
    
    const data = {
        item_id: formData.get('item_id'),
        portions: parseInt(formData.get('portions')) || 1,
        format: formData.get('format') || 'solo',
        drink: formData.get('drink') || null,
        sauces: formData.getAll('sauces'),
        supplements: formData.getAll('supplements'),
        meats: formData.getAll('meats'),
        variant: formData.get('variant') || null,
        bread: formData.get('bread') || null,
        tiramisu_flavor: formData.get('tiramisu_flavor') || null,
        main_dish: formData.get('main_dish') || null
    };
    
    data.third_meat = formData.get('third_meat') || null;
    if (formData.get('no_onions')) data.no_onions = true;
    const hiddenFields = [...form.querySelectorAll('.form-group.hidden [name]')].map(e=>e.name);
    hiddenFields.forEach(k => delete data[k]);
    if(data.drink) {
        const [drinkId,variant]=data.drink.split(':');
        data.drink=drinkId;
        if(variant) data.drink_variant=variant;
        if(Object.hasOwn(drinkVariants,data.item_id)) delete data.drink;
    }
    // Clean up null values
    Object.keys(data).forEach(key => {
        if (data[key] === null || data[key] === '' || (Array.isArray(data[key]) && data[key].length === 0)) {
            delete data[key];
        }
    });
    
    return data;
}

function closeCustomizationModal() {
    const modal = document.getElementById('cartModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    currentCustomizationItem = null;
    editingCartKey=null;
}

async function confirmAddToCart() {
    const itemData = getCustomizationFormData();
    if(Object.hasOwn(drinkVariants,itemData.item_id) && !itemData.drink_variant) {
        await updateCustomizationPrice();
        document.getElementById('drinkSelect').focus();
        return;
    }
    const result = await apiValidateItem(itemData);
    
    if (!result.success) {
        const errorMsg = await apiGetErrorMessage(result.error, currentLang);
        document.getElementById('customError').textContent = errorMsg;
        document.getElementById('customError').classList.remove('hidden');
        return;
    }
    
    // Create cart item with unique key
    const cartItem = {
        ...itemData,
        item_name: document.getElementById('customItemName').value,
        line_total_cents: result.total_cents,
        unique_key: `${itemData.item_id}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
    
    if(editingCartKey) {
        const index=cart.findIndex(i=>i.unique_key===editingCartKey);
        if(index>=0) cart[index]={...cartItem,unique_key:editingCartKey};
        else cart.push(cartItem);
    } else cart.push(cartItem);
    saveCart();
    updateCartUI();
    closeCustomizationModal();
    
    // Voice confirmation
    if (voiceEnabled) {
        const lang = currentLang;
        const messages = {
            'fr': `${cartItem.item_name} ajouté au panier`,
            'en': `${cartItem.item_name} added to cart`,
            'ru': `${cartItem.item_name} добавлен в корзину`,
            'ar': `تم إضافة ${cartItem.item_name} للسلة`,
            'es': `${cartItem.item_name} agregado al carrito`
        };
        speak(messages[lang] || `${cartItem.item_name} ajouté`, lang);
    }
}

// ===== CART SIDEBAR =====
function openCartSidebar() {
    document.getElementById('cartSidebar').classList.add('active');
    document.getElementById('cartBackdrop').classList.add('active');
    document.body.style.overflow = 'hidden';
    renderCart();
}

function closeCartSidebar() {
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('cartBackdrop').classList.remove('active');
    document.body.style.overflow = '';
}

function saveCart() {
    localStorage.setItem('mresto_cart', JSON.stringify(cart));
}

function updateCartUI() {
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + (item.portions || 1), 0);
    const countEl = document.querySelector('.cart-count');
    if (countEl) {
        countEl.textContent = totalItems;
        countEl.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

async function renderCart() {
    const container = document.getElementById('cartItems');
    const emptyEl = document.getElementById('cartEmpty');
    const formatter = getCurrencyFormatter(currentLang);
    const t = translations[currentLang];
    
    const checkout = document.querySelector('.cart-checkout');
    if (checkout) checkout.disabled = cart.length === 0;
    if (cart.length === 0) {
        container.innerHTML = '';
        emptyEl.classList.remove('hidden');
        document.getElementById('cartSubtotal').textContent = formatter.format(0);
        document.getElementById('cartTotal').textContent = formatter.format(0);
        return;
    }
    
    emptyEl.classList.add('hidden');
    
    let subtotal = 0;
    container.innerHTML = cart.map(item => {
        subtotal += item.line_total_cents;
        const details = buildItemDetails(item);
        return `
            <li class="cart-item" data-key="${item.unique_key}">
                <div class="cart-item-info">
                    <span class="cart-item-name">${item.item_name}</span>
                    <span class="cart-item-details">${details}</span>
                    <span class="cart-item-price">${formatter.format(item.line_total_cents / 100)}</span>
                </div>
                <div class="cart-item-controls">
                    <button class="cart-qty-btn" data-action="decrement" data-key="${item.unique_key}" aria-label="${t['cart.edit']}">−</button>
                    <span class="cart-qty">${item.portions || 1}</span>
                    <button class="cart-qty-btn" data-action="increment" data-key="${item.unique_key}" aria-label="${t['cart.edit']}">+</button>
                    <button class="cart-edit-btn" data-key="${item.unique_key}" aria-label="${t['cart.edit']}">✎</button>
                    <button class="cart-remove-btn" data-key="${item.unique_key}" aria-label="${t['cart.remove']}">🗑</button>
                </div>
            </li>
        `;
    }).join('');
    
    document.getElementById('cartSubtotal').textContent = formatter.format(subtotal / 100);
    document.getElementById('cartTotal').textContent = formatter.format(subtotal / 100);
    
    // Add event listeners
    container.querySelectorAll('.cart-qty-btn').forEach(btn => {
        btn.onclick = (e) => {
            const key = e.currentTarget.dataset.key;
            const action = e.currentTarget.dataset.action;
            updateCartItemQuantity(key, action === 'increment' ? 1 : -1);
        };
    });
    
    container.querySelectorAll('.cart-edit-btn').forEach(btn => {
        btn.onclick = (e) => editCartItem(e.currentTarget.dataset.key);
    });
    
    container.querySelectorAll('.cart-remove-btn').forEach(btn => {
        btn.onclick = (e) => removeCartItem(e.currentTarget.dataset.key);
    });
}

function buildItemDetails(item) {
    const parts = [];
    const t = translations[currentLang];
    
    if (item.format) parts.push(t[`cart.format.${item.format}`] || item.format);
    getIncludedFries(item.item_id,item.format).forEach(f=>parts.push(f.label));
    if (item.bread) parts.push(`${t['cart.bread']}: ${getBreadName(item.bread)}`);
    if (item.meats && item.meats.length) parts.push(`${t['cart.meat']}: ${item.meats.map(m => getMeatName(m)).join(', ')}`);
    if (item.third_meat) parts.push(`${t['cart.variant']}: ${getVariantName(item.third_meat)}`);
    if (item.variant) parts.push(`${t['cart.variant']}: ${getVariantName(item.variant)}`);
    if (item.drink || item.drink_variant) parts.push(`${t['cart.drink']}: ${getDrinkVariantName(item.drink_variant) || getDrinkName(item.drink)}`);
    if (item.sauces && item.sauces.length) parts.push(`${t['cart.sauces']}: ${item.sauces.map(s => getSauceName(s)).join(', ')}`);
    if (item.supplements && item.supplements.length) parts.push(`${t['cart.supplements']}: ${item.supplements.map(s => getSupplementName(s)).join(', ')}`);
    if (item.no_onions) parts.push(t['cart.noOnions'] || 'Sans oignons');
    if (item.tiramisu_flavor) parts.push(`${t['cart.tiramisuFlavor']}: ${getTiramisuFlavorName(item.tiramisu_flavor)}`);
    if (item.main_dish) parts.push(`${t['cart.studentMain']}: ${getStudentMainName(item.main_dish)}`);
    
    return parts.join(' · ');
}

function getBreadName(id) {
    const names = {
        'pain_rond': {fr:'Pain rond',en:'Round bread',ru:'Круглый хлеб',ar:'خبز دائري',es:'Pan redondo'},
        'baguette': {fr:'Baguette',en:'Baguette',ru:'Багет',ar:'باغيت',es:'Baguette'},
        'galette_durum': {fr:'Galette dürüm',en:'Dürüm wrap',ru:'Галета дюрюм',ar:'خبز دوروم',es:'Tortilla dürüm'},
        'galette_mini': {fr:'Galette mini',en:'Mini wrap',ru:'Мини лепёшка',ar:'خبز ميني',es:'Tortilla mini'},
        'bun_burger': {fr:'Pain burger',en:'Burger bun',ru:'Булка для бургера',ar:'خبز برغر',es:'Pan de hamburguesa'}
    };
    const n = names[id];
    return n ? n[currentLang] || n.fr : id;
}

function getMeatName(id) {
    const names = {
        'kebab': {fr:'Kebab',en:'Kebab',ru:'Кебаб',ar:'كباب',es:'Kebab'},
        'poulet': {fr:'Poulet',en:'Chicken',ru:'Курица',ar:'دجاج',es:'Pollo'},
        'kofte': {fr:'Köfte',en:'Köfte',ru:'Кёфте',ar:'كفتة',es:'Köfte'},
        'merguez': {fr:'Merguez',en:'Merguez',ru:'Мергез',ar:'مرغاز',es:'Merguez'},
        'tenders': {fr:'Tenders',en:'Tenders',ru:'Тендерсы',ar:'تندرز',es:'Tenders'},
        'cordon_bleu': {fr:'Cordon Bleu',en:'Cordon Bleu',ru:'Кордон блю',ar:'كوردون بلو',es:'Cordon Bleu'}
    };
    const n = names[id];
    return n ? n[currentLang] || n.fr : id;
}

function getVariantName(id) {
    const names = {
        'cordon_bleu': {fr:'Cordon Bleu',en:'Cordon Bleu',ru:'Кордон блю',ar:'كوردون بلو',es:'Cordon Bleu'},
        'tenders': {fr:'Tenders de poulet',en:'Chicken tenders',ru:'Тендерсы из курицы',ar:'تندرز دجاج',es:'Tenders de pollo'},
        'kofte': {fr:'Köfte',en:'Köfte',ru:'Кёфте',ar:'كفتة',es:'Köfte'},
        'adana': {fr:'Adana (épicé)',en:'Adana (spicy)',ru:'Адана (острый)',ar:'أضنة (حار)',es:'Adana (picante)'},
        'merguez': {fr:'Merguez',en:'Merguez',ru:'Мергез',ar:'مرغاز',es:'Merguez'}
    };
    const n = names[id];
    return n ? n[currentLang] || n.fr : id;
}

function getDrinkName(id) {
    const drink = drinksList.find(d => d.id === id) || menuDb?.categories?.flatMap(c=>c.items).find(d=>d.id===id);
    return drink ? (drink.name[currentLang] || drink.name.fr) : id;
}

function getSauceName(id) {
    const sauce = saucesList.find(s => s.id === id) || menuDb?.sauces?.find(s => s.id === id);
    return sauce ? (sauce.name[currentLang] || sauce.name.fr) : id;
}

function getSupplementName(id) {
    const supp = supplementsList.find(s => s.id === id) || menuDb?.supplements?.find(s => s.id === id);
    return supp ? (supp.name[currentLang] || supp.name.fr) : id;
}

function getTiramisuFlavorName(id) {
    const names = {
        'classic': {fr:'Classique',en:'Classic',ru:'Классический',ar:'كلاسيكي',es:'Clásico'},
        'pistachio': {fr:'Pistache',en:'Pistachio',ru:'Фисташковый',ar:'فستق',es:'Pistacho'},
        'speculoos': {fr:'Speculoos',en:'Speculoos',ru:'Спекулус',ar:'سبيكولوس',es:'Speculoos'}
    };
    const n = names[id];
    return n ? n[currentLang] || n.fr : id;
}

function getStudentMainName(id) {
    const item = menuDb.categories.flatMap(c => c.items).find(i => i.id === id);
    return item ? (item.name[currentLang] || item.name.fr) : id;
}

async function updateCartItemQuantity(key, delta) {
    const index = cart.findIndex(item => item.unique_key === key);
    if (index === -1) return;
    
    const newPortions = (cart[index].portions || 1) + delta;
    if (newPortions < 1) return;
    
    // Validate new quantity
    const testItem = { ...cart[index], portions: newPortions };
    const result = await apiValidateItem(testItem);
    
    if (!result.success) {
        const errorMsg = await apiGetErrorMessage(result.error, currentLang);
        alert(errorMsg);
        return;
    }
    
    cart[index].portions = newPortions;
    cart[index].line_total_cents = result.total_cents;
    saveCart();
    updateCartUI();
}

let editingCartKey=null;
async function editCartItem(key) {
    const item=cart.find(i=>i.unique_key===key);if(!item)return;
    closeCartSidebar();
    await openCustomizationModal(item.item_id,item.item_name);
    editingCartKey=key;
    const form=document.getElementById('customizationForm');
    for (const [field,val] of Object.entries(item)) {
        for(const input of form.elements) {
            if(input.name!==field)continue;
            if(input.type==='radio') {input.checked=input.value===val;if(input.checked)input.dispatchEvent(new Event('change',{bubbles:true}));}
            else if(input.type==='checkbox')input.checked=input.name==='no_onions'?Boolean(val):(Array.isArray(val)&&val.includes(input.value));
            else input.value=val;
        }
    }
    if(item.drink_variant) document.getElementById('drinkSelect').value=`${item.drink || item.item_id}:${item.drink_variant}`;
    form.dispatchEvent(new Event('change',{bubbles:true}));
    updateCustomizationPrice();
}

function removeCartItem(key) {
    cart = cart.filter(item => item.unique_key !== key);
    saveCart();
    updateCartUI();
}

function clearCart() {
    if (confirm(translations[currentLang]['cart.clearConfirm'] || 'Vider le panier ?')) {
        cart = [];
        saveCart();
        updateCartUI();
    }
}

// ===== CHECKOUT MODAL =====
async function openCheckoutModal() {
    if (cart.length === 0) return;
    
    closeCartSidebar();
    
    // Re-validate entire cart via server before showing checkout
    const validationResult = await apiCalculateCart(cart);
    if (!validationResult.success) {
        const errorMsg = await apiGetErrorMessage(validationResult.error, currentLang);
        alert(errorMsg);
        return;
    }
    
    renderCheckoutSummary();
    document.getElementById('checkoutPreview').classList.add('hidden');
    const checkoutErr = document.getElementById('checkoutError');
    if (checkoutErr) { checkoutErr.classList.add('hidden'); checkoutErr.textContent = ''; }
    updateCheckoutPlaceholders();
    syncDeliveryVisibility();
    selectedChannel = null;
    document.querySelectorAll('.channel-btn').forEach(b => b.classList.remove('selected'));
    
    const modal = document.getElementById('checkoutModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function getCheckoutDetails() {
    const nameEl = document.getElementById('customerName');
    const addrEl = document.getElementById('deliveryAddress');
    const commentEl = document.getElementById('orderComment');
    const fulfEl = document.querySelector('input[name="fulfillment"]:checked');
    return {
        customer_name: nameEl ? nameEl.value.trim() : '',
        fulfillment: fulfEl ? fulfEl.value : 'pickup',
        delivery_address: addrEl ? addrEl.value.trim() : '',
        special_instructions: commentEl ? commentEl.value.trim() : ''
    };
}

function syncDeliveryVisibility() {
    const group = document.getElementById('deliveryAddressGroup');
    if (!group) return;
    const isDelivery = getCheckoutDetails().fulfillment === 'delivery';
    group.classList.toggle('hidden', !isDelivery);
    if (!isDelivery) {
        const err = document.getElementById('checkoutError');
        if (err) { err.classList.add('hidden'); err.textContent = ''; }
    }
}

function updateCheckoutPlaceholders() {
    const t = translations[currentLang] || translations.fr;
    const nameEl = document.getElementById('customerName');
    const addrEl = document.getElementById('deliveryAddress');
    const commentEl = document.getElementById('orderComment');
    if (nameEl && t['checkout.namePlaceholder']) nameEl.placeholder = t['checkout.namePlaceholder'];
    if (addrEl && t['checkout.addressPlaceholder']) addrEl.placeholder = t['checkout.addressPlaceholder'];
    if (commentEl && t['checkout.commentPlaceholder']) commentEl.placeholder = t['checkout.commentPlaceholder'];
}

function validateCheckoutDetails() {
    const details = getCheckoutDetails();
    const err = document.getElementById('checkoutError');
    if (details.fulfillment === 'delivery' && !details.delivery_address) {
        const msg = (translations[currentLang] || translations.fr)['checkout.error.missing_address'] || 'Veuillez indiquer une adresse de livraison.';
        if (err) { err.textContent = msg; err.classList.remove('hidden'); }
        document.getElementById('deliveryAddress')?.focus();
        return null;
    }
    if (err) { err.classList.add('hidden'); err.textContent = ''; }
    return details;
}

// ===== NEW PAYMENT FLOW =====
async function processCheckout() {
    if (cart.length === 0 || !selectedChannel) {
        alert(translations[currentLang]['checkout.error.select_channel'] || 'Veuillez sélectionner un canal');
        return;
    }
    const details = validateCheckoutDetails();
    if (!details) return;
    
    const checkoutButton=document.getElementById('openChannel');
    if(checkoutButton.disabled) return;
    checkoutButton.disabled=true;
    // Append no_onions notes into special_instructions so both Python backend and static demo preserve them
    const noOnionsItems = cart.filter(i => i.no_onions).map(i => i.item_name);
    const noOnionsText = noOnionsItems.length
        ? `${translations[currentLang]['cart.noOnions'] || 'Sans oignons'}: ${[...new Set(noOnionsItems)].join(', ')}`
        : '';
    const combinedInstructions = [details.special_instructions, noOnionsText].filter(Boolean).join(' | ');
    const orderData = {
        items: cart.map(item => ({
            item_id: item.item_id,
            portions: item.portions || 1,
            format: item.format || 'solo',
            drink: item.drink || null,
            drink_variant: item.drink_variant || null,
            sauces: item.sauces || [],
            supplements: item.supplements || [],
            meats: item.meats || [],
            variant: item.variant || null,
            bread: item.bread || null,
            tiramisu_flavor: item.tiramisu_flavor || null,
            main_dish: item.main_dish || null,
            third_meat: item.third_meat || null,
            no_onions: Boolean(item.no_onions)
        })),
        channel: selectedChannel,
        fulfillment: details.fulfillment,
        delivery_address: details.delivery_address,
        customer_name: details.customer_name,
        customer_phone: '',
        special_instructions: combinedInstructions
    };
    
    try {
        const response = await fetch('/api/orders/create', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });
        
        const result = await response.json();
        
        if (result.success && result.order) {
            localStorage.setItem('mresto_last_order',result.order.id);
            // Clear cart
            cart = [];
            saveCart();
            updateCartUI();
            closeCheckoutModal();
            
            // Redirect to payment page
            window.location.href = `payment.html?order=${result.order.id}&lang=${currentLang}`;
        } else {
            const errorMsg = await apiGetErrorMessage(result.error, currentLang);
            alert(errorMsg);
        }
    } catch (error) {
        console.error('Error creating order:', error);
        alert(translations[currentLang]['payment.error.network'] || 'Erreur de connexion');
    } finally { checkoutButton.disabled=false; }
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').classList.remove('active');
    document.body.style.overflow = '';
}

function renderCheckoutSummary() {
    const container = document.getElementById('checkoutItems');
    const formatter = getCurrencyFormatter(currentLang);
    const t = translations[currentLang];
    
    let total = 0;
    container.innerHTML = cart.map(item => {
        total += item.line_total_cents;
        const details = buildItemDetails(item);
        return `
            <div class="checkout-item">
                <div class="checkout-item-name">${item.item_name}</div>
                <div class="checkout-item-details">${details}</div>
                <div class="checkout-item-qty-price">
                    ${item.portions || 1} × ${formatter.format(item.line_total_cents / 100 / (item.portions || 1))} = ${formatter.format(item.line_total_cents / 100)}
                </div>
            </div>
        `;
    }).join('');
    
    document.getElementById('checkoutTotal').textContent = formatter.format(total / 100);
}

function buildOrderMessage(details = getCheckoutDetails()) {
    const t = translations[currentLang];
    const formatter = getCurrencyFormatter(currentLang);
    const now = new Date();
    const dateStr = now.toLocaleDateString(currentLang === 'ar' ? 'ar-SA' : currentLang === 'ru' ? 'ru-RU' : currentLang, { day: '2-digit', month: '2-digit', year: 'numeric' });
    const timeStr = now.toLocaleTimeString(currentLang === 'ar' ? 'ar-SA' : currentLang === 'ru' ? 'ru-RU' : currentLang, { hour: '2-digit', minute: '2-digit' });
    
    const clientName = details.customer_name || t['checkout.defaultClient'] || 'Client web';
    const modeLabel = details.fulfillment === 'delivery' ? (t['checkout.delivery'] || 'Livraison') : (t['checkout.pickup'] || 'À emporter');
    let msg = `${t['checkout.draft']}\n`;
    msg += `===========================\n`;
    msg += `🕐 ${t['checkout.date'] || 'Date'}: ${dateStr} ${timeStr}\n`;
    msg += `👤 ${t['checkout.client'] || 'Client'}: ${clientName}\n`;
    msg += `📍 ${t['checkout.fulfillmentLabel'] || 'Mode'}: ${modeLabel}\n`;
    if (details.fulfillment === 'delivery' && details.delivery_address) {
        msg += `🏠 ${t['checkout.addressShort'] || 'Adresse'}: ${details.delivery_address}\n`;
    }
    if (details.special_instructions) {
        msg += `📝 ${t['checkout.commentShort'] || 'Commentaire'}: ${details.special_instructions}\n`;
    }
    msg += `\n📋 ${t['checkout.items'] || 'Articles'}:\n`;
    
    cart.forEach((item, idx) => {
        msg += `${idx + 1}. ${item.item_name} (${t[`cart.format.${item.format}`] || item.format})\n`;
        const itemDetails = buildItemDetails(item).split(' · ').slice(item.format ? 1 : 0).filter(Boolean);
        itemDetails.forEach(d => {
            msg += `   - ${d}\n`;
        });
        msg += `   ${item.portions || 1} × ${formatter.format(item.line_total_cents / 100 / (item.portions || 1))} = ${formatter.format(item.line_total_cents / 100)}\n\n`;
    });
    
    const grandTotal = cart.reduce((sum, item) => sum + item.line_total_cents, 0);
    msg += `💰 ${t['checkout.totalLabel'] || 'Total'}: ${formatter.format(grandTotal / 100)}\n\n`;
    msg += `${t['checkout.channelLabel']}: ${selectedChannel === 'telegram' ? t['checkout.telegramLabel'] : t['checkout.whatsappLabel']}`;
    
    return msg;
}

async function generateOrderMessage() {
    const validationResult = await apiCalculateCart(cart);
    if (!validationResult.success) {
        const errorMsg = await apiGetErrorMessage(validationResult.error, currentLang);
        throw new Error(errorMsg);
    }
    return buildOrderMessage();
}

async function selectChannel(channel) {
    selectedChannel = channel;
    document.querySelectorAll('.channel-btn').forEach(button => button.classList.remove('selected'));
    document.querySelector(`.channel-btn[data-channel="${channel}"]`).classList.add('selected');

    const preview = document.getElementById('checkoutPreview');
    const textarea = document.getElementById('orderMessage');
    try {
        if (channel === 'telegram') {
            // The cart was validated when checkout opened. Keep navigation in the click.
            const details = validateCheckoutDetails();
            if (!details) return;
            const message = buildOrderMessage(details);
            textarea.value = message;
            preview.classList.remove('hidden');
            navigateToTelegram(openTelegramWindow(), message);
            return;
        }
        textarea.value = await generateOrderMessage();
        preview.classList.remove('hidden');
    } catch (error) {
        alert(error.message);
    }
}

async function refreshCheckoutPreviewIfOpen() {
    if (!selectedChannel) return;
    const preview = document.getElementById('checkoutPreview');
    if (!preview || preview.classList.contains('hidden')) return;
    try {
        document.getElementById('orderMessage').value = await generateOrderMessage();
    } catch (e) { /* Ignore validation race while editing */ }
}

const DEMO_SITE_URL = 'https://haydar1400.github.io/mresto-demo/';

function openTelegramWindow() {
    const popup = window.open('about:blank', '_blank');
    if (popup) popup.opener = null;
    return popup;
}

function navigateToTelegram(popup, message) {
    const url = `https://t.me/share/url?url=${encodeURIComponent(DEMO_SITE_URL)}&text=${encodeURIComponent(message)}`;
    if (popup) popup.location.href = url;
    else window.location.assign(url);
}

async function shareTelegramOrder(orderId, lang) {
    if (!orderId) return;
    const popup = openTelegramWindow();
    try {
        const response = await fetch(`/api/orders/draft_message?order_id=${encodeURIComponent(orderId)}&lang=${encodeURIComponent(lang)}`);
        const data = await response.json();
        if (data.success && data.message) navigateToTelegram(popup, data.message);
        else popup?.close();
    } catch (error) {
        popup?.close();
        console.error(error);
    }
}

async function copyOrderMessage() {
    const textarea = document.getElementById('orderMessage');
    if (selectedChannel === 'telegram') textarea.value = buildOrderMessage();
    try {
        await navigator.clipboard.writeText(textarea.value);
    } catch {
        textarea.select();
        if (!document.execCommand('copy')) return;
    }

    const btn = document.getElementById('copyOrder');
    btn.textContent = translations[currentLang]['checkout.copied'] || 'Copié !';
    setTimeout(() => btn.textContent = translations[currentLang]['checkout.copy'], 2000);
}

// ===== EVENT LISTENERS SETUP =====
function setupCartEventListeners() {
    // Cart button
    document.querySelector('.cart-btn').addEventListener('click', openCartSidebar);
    
    // Cart sidebar
    document.querySelector('.cart-close').addEventListener('click', closeCartSidebar);
    document.getElementById('cartBackdrop').addEventListener('click', closeCartSidebar);
    document.querySelector('.cart-clear').addEventListener('click', clearCart);
    document.querySelector('.cart-checkout').addEventListener('click', openCheckoutModal);
    
    // Customization modal
    document.querySelector('#cartModal .modal-close').addEventListener('click', closeCustomizationModal);
    document.querySelector('#cartModal .modal-cancel').addEventListener('click', closeCustomizationModal);
    document.querySelector('#cartModal .modal-confirm').addEventListener('click', confirmAddToCart);
    document.getElementById('cartModal').addEventListener('click', (e) => {
        if (e.target.id === 'cartModal') closeCustomizationModal();
    });
    
    // Checkout modal
    document.querySelector('#checkoutModal .modal-close').addEventListener('click', closeCheckoutModal);
    document.querySelector('#checkoutModal .modal-cancel').addEventListener('click', closeCheckoutModal);
    document.getElementById('checkoutModal').addEventListener('click', (e) => {
        if (e.target.id === 'checkoutModal') closeCheckoutModal();
    });
    
    // Channel selection
    document.querySelectorAll('.channel-btn').forEach(btn => {
        btn.addEventListener('click', () => selectChannel(btn.dataset.channel));
    });
    
    document.getElementById('copyOrder').addEventListener('click', copyOrderMessage);
    document.getElementById('openChannel').addEventListener('click', processCheckout);
    document.querySelectorAll('input[name="fulfillment"]').forEach(r => {
        r.addEventListener('change', () => { syncDeliveryVisibility(); refreshCheckoutPreviewIfOpen(); });
    });
    ['customerName', 'deliveryAddress', 'orderComment'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', refreshCheckoutPreviewIfOpen);
    });
    
    // Keyboard: Escape to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (document.getElementById('cartModal').classList.contains('active')) closeCustomizationModal();
            if (document.getElementById('cartSidebar').classList.contains('active')) closeCartSidebar();
            if (document.getElementById('checkoutModal').classList.contains('active')) closeCheckoutModal();
        }
    });
}

// Update the init function to load cart and setup listeners
const originalInit = init;
init = async function() {
    await originalInit();
    updateCartCount();
    const last=localStorage.getItem('mresto_last_order');
    if(last && /^[0-9a-f-]{36}$/.test(last)){
        const a=document.createElement('a');a.className='btn btn-secondary';a.href=`track.html?order=${last}&lang=${currentLang}`;
        a.textContent=translations[currentLang]['payment.track']||'Suivre ma commande';
        a.dataset.i18n='payment.track';
        const row=document.createElement('div');row.className='hero-order-row';
        row.append(a);
        const studentNote=document.querySelector('.student-note');
        if(studentNote)studentNote.before(row);else document.querySelector('.hero-content')?.append(row);
    }
    setupCartEventListeners();
    document.querySelectorAll('.drink-card').forEach((el,i)=>{
        const ids=['limo_grenade','limo_poire','limo_raisin','limo_feijoa','tarkhoun','ayran'];
        const itemId=ids[i];if(!itemId)return;
        const act=()=>{const item=menuDb.categories.flatMap(c=>c.items).find(x=>x.id===itemId);if(item)openCustomizationModal(itemId,item.name[currentLang]||item.name.fr);};
        el.setAttribute('role','button');el.tabIndex=0;
        el.addEventListener('click',act);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act();}});
    });
    
    // Update cart count on language change (already handled by setLanguage calling renderMenu)
    const originalSetLanguage = setLanguage;
    setLanguage = function(lang) {
        originalSetLanguage(lang);
        updateCheckoutPlaceholders();
        refreshCheckoutPreviewIfOpen();
        const trackLink=document.querySelector('.hero-order-row a');
        if(trackLink) trackLink.href=`track.html?order=${last}&lang=${lang}`;
        updateCartCount();
        if (document.getElementById('cartSidebar').classList.contains('active')) {
            renderCart();
        }
    };
};

function updateI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el=>{
        const key=el.dataset.i18n, value=translations[currentLang]?.[key];
        if(value && !el.querySelector('span[id]') && !el.querySelector('svg') && el.id!=='cartModalTitle') el.textContent=value;
    });
}
window.translations=translations;
window.MrestoI18n={
    getCurrentLang:()=>currentLang,
    t:key=>translations[currentLang]?.[key] || translations.fr?.[key],
    translatePage:()=>setLanguage(currentLang),
    setLang:lang=>setLanguage(lang)
};
const finalizedLabels={
 fr:['Continuer vers le paiement','Paiement par carte au comptoir','La préparation commence uniquement après confirmation du paiement par le personnel.','Demander le paiement au comptoir','Personnalisez votre repas','Aperçu de composition (schématique)','Commandes à payer au comptoir','Confirmer le paiement (démo)','Code équipe (démo)','Aucun paiement en attente','Déverrouiller','Démo — aucun débit réel'],
 en:['Continue to payment','Pay by card at the counter','Preparation starts only after staff confirms payment.','Request counter payment','Customize your meal','Ingredient preview (schematic)','Orders awaiting counter payment','Confirm payment (demo)','Staff code (demo)','No pending payments','Unlock','Demo — no actual charge'],
 es:['Continuar al pago','Pagar con tarjeta en el mostrador','La preparación empieza solo cuando el personal confirma el pago.','Solicitar pago en el mostrador','Personaliza tu comida','Vista de ingredientes (esquema)','Pedidos pendientes de pago','Confirmar pago (demo)','Código de equipo (demo)','No hay pagos pendientes','Desbloquear','Demo — sin cargo real'],
 ar:['متابعة إلى الدفع','الدفع بالبطاقة عند الصندوق','يبدأ التحضير فقط بعد تأكيد الدفع من الموظف.','طلب الدفع عند الصندوق','خصص وجبتك','معاينة المكونات (رسم توضيحي)','طلبات بانتظار الدفع','تأكيد الدفع (تجريبي)','رمز الموظف (تجريبي)','لا توجد دفعات معلقة','فتح','عرض تجريبي — لا خصم حقيقي'],
 ru:['Перейти к оплате','Оплата картой на кассе','Приготовление начнётся только после подтверждения оплаты сотрудником.','Запросить оплату на кассе','Соберите своё блюдо','Схематический вид ингредиентов','Заказы, ожидающие оплаты на кассе','Подтвердить оплату (демо)','Код сотрудника (демо)','Нет ожидающих оплат','Открыть','Демо — реального списания нет']
};
const finalizedKeys=['checkout.open','payment.on_site.desc','payment.on_site.notice_desc','payment.on_site.confirm','composer.future','composer.preview','staff.pending','staff.confirm','staff.code','staff.empty','staff.unlock','demo.notice'];
Object.assign(translations.en,{
 'payment.title':'Order payment','payment.order_ref':'Order no.','payment.summary':'Order summary','payment.total':'Total',
 'payment.choose_method':'Choose your payment method','payment.on_site.title':'Pay at the counter','payment.online.title':'Online / mobile payment',
 'payment.online.desc':'Card, Apple Pay, Google Pay (demo)','payment.future':'Demo mode','payment.demo_mode':'DEMO MODE',
 'payment.demo_notice':'Demo only. No real transaction will take place.','payment.demo_title':'Online payment simulation',
 'payment.demo_desc':'Choose a simulation outcome:','payment.demo.success':'Payment successful!','payment.demo.declined':'Payment declined',
 'payment.demo.cancelled':'Cancel payment','payment.on_site.notice_title':'Counter payment','payment.processing':'Processing…',
 'payment.confirm':'Confirm payment','payment.back':'Back to cart','payment.retry':'Try again','payment.track':'Track my order',
 'payment.error.no_order':'No order specified','payment.error.not_found':'Order not found','payment.error.network':'Connection error',
 'payment.error.failed':'Payment failed','payment.on_site.success_title':'Counter payment requested',
 'payment.on_site.success_desc':'Staff will confirm your payment at the counter.','payment.demo.success_desc':'Your demo order is confirmed and sent to the kitchen.',
 'payment.demo.declined_title':'Payment declined','payment.demo.declined_desc':'Please try again or choose another payment method.',
 'payment.demo.cancelled_title':'Payment cancelled','payment.demo.cancelled_desc':'Your order has not been sent to the kitchen.',
 'track.title':'Track your order','track.order_ref':'Order no.','track.timeline':'Order status','track.queue':'Your place in the queue',
 'track.orders_ahead':'order(s) ahead of you','track.estimated_time':'Estimated wait:','track.queue_notice':'This is an estimate and may vary with demand.',
 'track.details':'Order details','track.total':'Total','track.share':'Share','track.share.telegram':'Telegram','track.share.whatsapp':'WhatsApp',
 'track.back_home':'Back to home','track.status.awaiting_payment':'Awaiting payment','track.status.payment_confirmed':'Payment confirmed',
 'track.status.awaiting_preparation':'Awaiting preparation','track.status.in_preparation':'In preparation','track.status.ready':'Ready',
 'track.status.collected':'Collected','track.status.cancelled':'Cancelled','track.soon':'Soon',
 'track.error.no_order':'No order specified','track.error.not_found':'Order not found','track.error.network':'Connection error',
 'kitchen.title':'Kitchen dashboard','kitchen.badge':'KITCHEN','kitchen.active_orders':'Active','kitchen.waiting_orders':'Waiting',
 'kitchen.ready_orders':'Ready','kitchen.refresh':'Refresh','kitchen.auto_refresh':'Auto','kitchen.empty':'No orders',
 'kitchen.status.awaiting_payment':'Awaiting payment','kitchen.status.payment_confirmed':'Payment confirmed',
 'kitchen.status.awaiting_preparation':'Awaiting preparation','kitchen.status.in_preparation':'In preparation','kitchen.status.ready':'Ready',
 'kitchen.status.collected':'Collected','kitchen.status.cancelled':'Cancelled','kitchen.detail.customer':'Customer',
 'kitchen.detail.instructions':'Special instructions','kitchen.detail.items':'Ingredients','kitchen.detail.total':'Total',
 'kitchen.adjust_time':'Adjust wait:','kitchen.action.start_preparation':'Start preparation','kitchen.action.mark_ready':'Mark ready',
 'kitchen.action.mark_collected':'Mark collected','kitchen.action.view':'View details','kitchen.action.adjust_time':'Update wait',
 'kitchen.payment.on_site':'Counter','kitchen.payment.online':'Online','kitchen.payment.success':'Confirmed','kitchen.payment.pending':'Pending',
 'kitchen.payment.declined':'Declined','kitchen.payment.cancelled':'Cancelled','kitchen.customer.anonymous':'Anonymous customer'
});
for(const lang of Object.keys(translations)) translations[lang]['track.total']=translations[lang]['checkout.total'];
for(const [lang,value] of Object.entries({fr:'MODE DÉMO',en:'DEMO MODE',es:'MODO DEMO',ru:'ДЕМО',ar:'وضع تجريبي'})) translations[lang]['payment.future']=value;
for (const lang of Object.keys(finalizedLabels)) finalizedKeys.forEach((key,i)=>translations[lang][key]=finalizedLabels[lang][i]);
const studentNoteTranslations={
    fr:['Étudiants, on pense à vous !','Menu étudiant · 10 €'],
    en:['Students, we’re thinking of you!','Student meal · €10'],
    es:['¡Estudiantes, pensamos en vosotros!','Menú estudiantil · 10 €'],
    ar:['طلابنا، أنتم في بالنا!','وجبة الطلاب · 10 €'],
    ru:['Студенты, мы думаем о вас!','Студенческое меню · 10 €']
};
for(const lang of Object.keys(studentNoteTranslations)){
    [translations[lang]['student.note'],translations[lang]['student.offer']]=studentNoteTranslations[lang];
}
const extraV12Translations = {
    fr: {
        'cart.noOnions': 'Sans oignons',
        'footer.kitchen': 'Espace cuisine (démo · code 2026)',
        'checkout.detailsTitle': 'Informations de commande',
        'checkout.customerName': 'Nom (optionnel)',
        'checkout.namePlaceholder': 'Ex. Karim',
        'checkout.fulfillmentLabel': 'Mode de retrait',
        'checkout.pickup': 'À emporter / Sur place',
        'checkout.delivery': 'Livraison (démo)',
        'checkout.address': 'Adresse de livraison',
        'checkout.addressShort': 'Adresse',
        'checkout.addressPlaceholder': 'Ex. 12 Rue Crébillon, Nantes',
        'checkout.comment': 'Commentaire / allergies (optionnel)',
        'checkout.commentShort': 'Commentaire',
        'checkout.commentPlaceholder': 'Ex. Bien cuit, sans piment...',
        'checkout.error.missing_address': 'Veuillez indiquer une adresse de livraison.',
        'checkout.defaultClient': 'Client web'
    },
    en: {
        'cart.noOnions': 'No onions',
        'footer.kitchen': 'Kitchen dashboard (demo · code 2026)',
        'checkout.detailsTitle': 'Order information',
        'checkout.customerName': 'Name (optional)',
        'checkout.namePlaceholder': 'e.g. Alex',
        'checkout.fulfillmentLabel': 'Fulfillment',
        'checkout.pickup': 'Pickup / Dine-in',
        'checkout.delivery': 'Delivery (demo)',
        'checkout.address': 'Delivery address',
        'checkout.addressShort': 'Address',
        'checkout.addressPlaceholder': 'e.g. 12 Rue Crébillon, Nantes',
        'checkout.comment': 'Comment / allergies (optional)',
        'checkout.commentShort': 'Comment',
        'checkout.commentPlaceholder': 'e.g. Well done, no chili...',
        'checkout.error.missing_address': 'Please enter a delivery address.',
        'checkout.defaultClient': 'Web customer'
    },
    es: {
        'cart.noOnions': 'Sin cebolla',
        'footer.kitchen': 'Panel de cocina (demo · código 2026)',
        'checkout.detailsTitle': 'Datos del pedido',
        'checkout.customerName': 'Nombre (opcional)',
        'checkout.namePlaceholder': 'Ej. Carlos',
        'checkout.fulfillmentLabel': 'Modalidad',
        'checkout.pickup': 'Recogida / En local',
        'checkout.delivery': 'Entrega (demo)',
        'checkout.address': 'Dirección de entrega',
        'checkout.addressShort': 'Dirección',
        'checkout.addressPlaceholder': 'Ej. 12 Rue Crébillon, Nantes',
        'checkout.comment': 'Comentario / alergias (opcional)',
        'checkout.commentShort': 'Comentario',
        'checkout.commentPlaceholder': 'Ej. Bien hecho, sin picante...',
        'checkout.error.missing_address': 'Por favor, indica una dirección de entrega.',
        'checkout.defaultClient': 'Cliente web'
    },
    ar: {
        'cart.noOnions': 'بدون بصل',
        'footer.kitchen': 'لوحة المطبخ (تجريبي · الرمز 2026)',
        'checkout.detailsTitle': 'معلومات الطلب',
        'checkout.customerName': 'الاسم (اختياري)',
        'checkout.namePlaceholder': 'مثال: كريم',
        'checkout.fulfillmentLabel': 'طريقة الاستلام',
        'checkout.pickup': 'استلام من المطعم',
        'checkout.delivery': 'توصيل (تجريبي)',
        'checkout.address': 'عنوان التوصيل',
        'checkout.addressShort': 'العنوان',
        'checkout.addressPlaceholder': 'مثال: 12 Rue Crébillon, Nantes',
        'checkout.comment': 'ملاحظة / حساسية (اختياري)',
        'checkout.commentShort': 'ملاحظة',
        'checkout.commentPlaceholder': 'مثال: ناضج جيداً، بدون حار...',
        'checkout.error.missing_address': 'يرجى إدخال عنوان التوصيل.',
        'checkout.defaultClient': 'عميل الويب'
    },
    ru: {
        'cart.noOnions': 'Без лука',
        'footer.kitchen': 'Панель кухни (демо · код 2026)',
        'checkout.detailsTitle': 'Данные заказа',
        'checkout.customerName': 'Имя (необязательно)',
        'checkout.namePlaceholder': 'Например: Амир',
        'checkout.fulfillmentLabel': 'Способ получения',
        'checkout.pickup': 'Самовывоз / В зале',
        'checkout.delivery': 'Доставка (демо)',
        'checkout.address': 'Адрес доставки',
        'checkout.addressShort': 'Адрес',
        'checkout.addressPlaceholder': 'Например: 12 Rue Crébillon, Nantes',
        'checkout.comment': 'Комментарий / аллергии (необязательно)',
        'checkout.commentShort': 'Комментарий',
        'checkout.commentPlaceholder': 'Например: хорошо прожарить, без острого...',
        'checkout.error.missing_address': 'Пожалуйста, укажите адрес доставки.',
        'checkout.defaultClient': 'Клиент сайта'
    }
};
for (const [lang, dict] of Object.entries(extraV12Translations)) {
    if (translations[lang]) Object.assign(translations[lang], dict);
}
document.addEventListener('DOMContentLoaded', ()=>{
    if(document.getElementById('menuCategories')) init();
    else setLanguage(currentLang);
});

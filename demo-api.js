(function (root) {
    'use strict';

    const DEMO_STORAGE_KEY = 'mresto_demo_orders_v1';
    const DEMO_STAFF_PIN = '2026';

    const DRINK_VARIANT_LABELS = {
        coca: { fr: 'Coca-Cola', en: 'Coca-Cola', es: 'Coca-Cola', ar: 'كوكا كولا', ru: 'Кока-Кола' },
        fanta: { fr: 'Fanta', en: 'Fanta', es: 'Fanta', ar: 'فانتا', ru: 'Фанта' },
        oasis: { fr: 'Oasis', en: 'Oasis', es: 'Oasis', ar: 'أواسيس', ru: 'Оазис' },
        ice_tea: { fr: 'Ice Tea', en: 'Ice Tea', es: 'Ice Tea', ar: 'شاي مثلج', ru: 'Холодный чай' },
        sprite: { fr: 'Sprite', en: 'Sprite', es: 'Sprite', ar: 'سبرايت', ru: 'Спрайт' },
        still: { fr: 'Eau plate', en: 'Still water', es: 'Agua sin gas', ar: 'ماء غير غازي', ru: 'Вода без газа' },
        sparkling: { fr: 'Eau gazeuse', en: 'Sparkling water', es: 'Agua con gas', ar: 'ماء غازي', ru: 'Газированная вода' }
    };

    const DRINK_VARIANTS = {
        canette: new Set(['coca', 'fanta', 'oasis', 'ice_tea', 'sprite']),
        water: new Set(['still', 'sparkling'])
    };

    const BREAD_DETAILS = {
        pain_rond: { id: 'pain_rond', name: { fr: 'Pain rond', en: 'Round bread', ru: 'Круглый хлеб', ar: 'خبز دائري', es: 'Pan redondo' } },
        baguette: { id: 'baguette', name: { fr: 'Baguette', en: 'Baguette', ru: 'Багет', ar: 'باغيت', es: 'Baguette' } },
        galette_durum: { id: 'galette_durum', name: { fr: 'Galette dürüm', en: 'Dürüm wrap', ru: 'Галета дюрюм', ar: 'خبز دوروم', es: 'Tortilla dürüm' } },
        galette_mini: { id: 'galette_mini', name: { fr: 'Galette mini', en: 'Mini wrap', ru: 'Мини лепёшка', ar: 'خبز ميني', es: 'Tortilla mini' } },
        bun_burger: { id: 'bun_burger', name: { fr: 'Pain burger', en: 'Burger bun', ru: 'Булка для бургера', ar: 'خبز برغر', es: 'Pan de hamburguesa' } }
    };

    const MEAT_DETAILS = {
        kebab: { id: 'kebab', name: { fr: 'Kebab', en: 'Kebab', ru: 'Кебаб', ar: 'كباب', es: 'Kebab' } },
        poulet: { id: 'poulet', name: { fr: 'Poulet', en: 'Chicken', ru: 'Курица', ar: 'دجاج', es: 'Pollo' } },
        kofte: { id: 'kofte', name: { fr: 'Köfte', en: 'Köfte', ru: 'Кёфте', ar: 'كفتة', es: 'Köfte' } },
        merguez: { id: 'merguez', name: { fr: 'Merguez', en: 'Merguez', ru: 'Мергез', ar: 'مرغاز', es: 'Merguez' } },
        tenders: { id: 'tenders', name: { fr: 'Tenders', en: 'Tenders', ru: 'Тендерсы', ar: 'تندرز', es: 'Tenders' } },
        cordon_bleu: { id: 'cordon_bleu', name: { fr: 'Cordon Bleu', en: 'Cordon Bleu', ru: 'Кордон блю', ar: 'كوردون بلو', es: 'Cordon Bleu' } }
    };

    const VARIANT_DETAILS = {
        cordon_bleu: { id: 'cordon_bleu', name: { fr: 'Cordon Bleu', en: 'Cordon Bleu', ru: 'Кордон блю', ar: 'كوردون بلو', es: 'Cordon Bleu' } },
        tenders: { id: 'tenders', name: { fr: 'Tenders de poulet', en: 'Chicken tenders', ru: 'Тендерсы из курицы', ar: 'تندرز دجاج', es: 'Tenders de pollo' } },
        kofte: { id: 'kofte', name: { fr: 'Köfte', en: 'Köfte', ru: 'Кёфте', ar: 'كفتة', es: 'Köfte' } },
        adana: { id: 'adana', name: { fr: 'Adana (épicé)', en: 'Adana (spicy)', ru: 'Адана (острый)', ar: 'أضنة (حار)', es: 'Adana (picante)' } },
        merguez: { id: 'merguez', name: { fr: 'Merguez', en: 'Merguez', ru: 'Мергез', ar: 'مرغاز', es: 'Merguez' } }
    };

    const TIRAMISU_FLAVORS = [
        { id: 'classic', name: { fr: 'Classique', en: 'Classic', ru: 'Классический', ar: 'كلاسيكي', es: 'Clásico' } },
        { id: 'pistachio', name: { fr: 'Pistache', en: 'Pistachio', ru: 'Фисташковый', ar: 'فستق', es: 'Pistacho' } },
        { id: 'speculoos', name: { fr: 'Speculoos', en: 'Speculoos', ru: 'Спекулус', ar: 'سبيكولوس', es: 'Speculoos' } }
    ];

    const STATUS_TRANSLATIONS = {
        fr: {
            awaiting_payment: 'En attente de paiement',
            payment_confirmed: 'Paiement confirmé',
            awaiting_preparation: 'En attente de préparation',
            in_preparation: 'En préparation',
            ready: 'Prête',
            collected: 'Retirée',
            cancelled: 'Annulée'
        },
        en: {
            awaiting_payment: 'Awaiting payment',
            payment_confirmed: 'Payment confirmed',
            awaiting_preparation: 'Awaiting preparation',
            in_preparation: 'In preparation',
            ready: 'Ready',
            collected: 'Collected',
            cancelled: 'Cancelled'
        },
        es: {
            awaiting_payment: 'Esperando pago',
            payment_confirmed: 'Pago confirmado',
            awaiting_preparation: 'Esperando preparación',
            in_preparation: 'En preparación',
            ready: 'Lista',
            collected: 'Recogida',
            cancelled: 'Cancelada'
        },
        ar: {
            awaiting_payment: 'بانتظار الدفع',
            payment_confirmed: 'تم تأكيد الدفع',
            awaiting_preparation: 'بانتظار التحضير',
            in_preparation: 'قيد التحضير',
            ready: 'جاهزة',
            collected: 'تم الاستلام',
            cancelled: 'ملغاة'
        },
        ru: {
            awaiting_payment: 'Ожидание оплаты',
            payment_confirmed: 'Оплата подтверждена',
            awaiting_preparation: 'Ожидание приготовления',
            in_preparation: 'Готовится',
            ready: 'Готово',
            collected: 'Получено',
            cancelled: 'Отменено'
        }
    };

    const EXTRA_LABELS = {
        pain_rond: { fr: 'Pain rond', en: 'Round bread', es: 'Pan redondo', ar: 'خبز دائري', ru: 'Круглый хлеб' },
        baguette: { fr: 'Baguette', en: 'Baguette', es: 'Baguette', ar: 'باغيت', ru: 'Багет' },
        galette_durum: { fr: 'Galette dürüm', en: 'Dürüm wrap', es: 'Tortilla dürüm', ar: 'خبز دوروم', ru: 'Лаваш' },
        galette_mini: { fr: 'Galette mini', en: 'Mini wrap', es: 'Tortilla mini', ar: 'خبز صغير', ru: 'Мини-лаваш' },
        bun_burger: { fr: 'Pain burger', en: 'Burger bun', es: 'Pan de hamburguesa', ar: 'خبز البرغر', ru: 'Булочка' },
        kebab: { fr: 'Kebab', en: 'Kebab', es: 'Kebab', ar: 'كباب', ru: 'Кебаб' },
        poulet: { fr: 'Poulet', en: 'Chicken', es: 'Pollo', ar: 'دجاج', ru: 'Курица' },
        merguez: { fr: 'Merguez', en: 'Merguez', es: 'Merguez', ar: 'مرقاز', ru: 'Мергез' },
        kofte: { fr: 'Köfte', en: 'Köfte', es: 'Köfte', ar: 'كفتة', ru: 'Кёфте' },
        adana: { fr: 'Adana', en: 'Adana', es: 'Adana', ar: 'أضنة', ru: 'Адана' },
        tenders: { fr: 'Tenders de poulet', en: 'Chicken tenders', es: 'Tiras de pollo', ar: 'شرائح دجاج', ru: 'Куриные стрипсы' },
        cordon_bleu: { fr: 'Cordon bleu', en: 'Cordon bleu', es: 'Cordon bleu', ar: 'كوردون بلو', ru: 'Кордон блю' },
        classic: { fr: 'Classique', en: 'Classic', es: 'Clásico', ar: 'كلاسيكي', ru: 'Классический' },
        pistachio: { fr: 'Pistache', en: 'Pistachio', es: 'Pistacho', ar: 'فستق', ru: 'Фисташковый' },
        speculoos: { fr: 'Spéculoos', en: 'Speculoos', es: 'Speculoos', ar: 'سبيكولوس', ru: 'Спекулос' },
        menu_etudiant: { fr: 'Menu étudiant', en: 'Student menu', es: 'Menú estudiantil', ar: 'وجبة الطلاب', ru: 'Студенческое меню' }
    };

    const NO_ONIONS_LABEL = {
        fr: 'Sans oignons',
        en: 'No onions',
        es: 'Sin cebolla',
        ar: 'بدون بصل',
        ru: 'Без лука'
    };

    const FULFILLMENT_LABELS = {
        pickup: { fr: 'À emporter / Sur place', en: 'Pickup / Dine-in', es: 'Recogida / En local', ar: 'استلام من المطعم', ru: 'Самовывоз / В зале' },
        delivery: { fr: 'Livraison (démo)', en: 'Delivery (demo)', es: 'Entrega (demo)', ar: 'توصيل (تجريبي)', ru: 'Доставка (демо)' }
    };

    const ORDER_FIELDS = [
        'item_id', 'portions', 'format', 'drink', 'drink_variant', 'sauces', 'supplements',
        'meats', 'variant', 'bread', 'tiramisu_flavor', 'third_meat', 'main_dish', 'no_onions'
    ];

    const ACTIVE_STATUSES = new Set(['awaiting_preparation', 'in_preparation', 'payment_confirmed']);
    const INHERENT_MENU_ITEMS = new Set(['plov_menu', 'plov_complet', 'riz_menu']);
    const REGULAR_MENU_INCLUDED_DRINKS = new Set(['canette', 'water']);
    const NO_FREE_SAUCE_ITEMS = new Set(['riz_solo', 'dovga_solo', 'dovga_pain']);

    function isPlainObject(v) {
        return v !== null && typeof v === 'object' && !Array.isArray(v);
    }

    function uuid4() {
        if (root.crypto && typeof root.crypto.randomUUID === 'function') {
            return root.crypto.randomUUID();
        }
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    function hex32() {
        let out = '';
        for (let i = 0; i < 32; i++) out += (Math.random() * 16 | 0).toString(16);
        return out;
    }

    function createEngine(db, rulesData) {
        const rules = rulesData.rules;
        const itemsMap = {};
        for (const cat of db.categories) {
            for (const item of cat.items) itemsMap[item.id] = item;
        }
        const supplementsMap = {};
        for (const s of db.supplements) supplementsMap[s.id] = Math.round(s.price * 100);
        const saucesMap = {};
        for (const s of db.sauces) saucesMap[s.id] = s;
        const extraSaucePriceCents = Math.round(db.meta.extra_sauce_price * 100);
        const freeSaucesCount = db.meta.free_sauces_count;
        const drinksCat = db.categories[db.categories.length - 1];
        const validDrinkIds = new Set(drinksCat.items.map(d => d.id));
        const itemsWithMenuFormat = new Set(
            Object.keys(itemsMap).filter(id => itemsMap[id].price_menu !== undefined)
        );
        const sauceForbiddenItems = new Set(rules.sauce_rules.strictly_forbidden_sauce_items);

        function validateAndCalculateItem(cartItem) {
            if (!isPlainObject(cartItem)) return [false, 'INVALID_ITEM', 0];

            const itemId = cartItem.item_id;
            const portions = cartItem.portions !== undefined ? cartItem.portions : 1;
            const formatType = cartItem.format !== undefined ? cartItem.format : 'solo';
            const drink = cartItem.drink;
            const sauces = cartItem.sauces || [];
            const supplements = cartItem.supplements || [];
            const meats = cartItem.meats || [];
            const bread = cartItem.bread;
            const mainDish = cartItem.main_dish;

            if (typeof portions !== 'number' || !Number.isInteger(portions) || portions <= 0) {
                return [false, 'INVALID_PORTIONS', 0];
            }

            if (itemId !== 'menu_etudiant' && !Object.prototype.hasOwnProperty.call(itemsMap, itemId)) {
                return [false, 'UNKNOWN_ITEM', 0];
            }

            const drinkVariant = cartItem.drink_variant;
            if (drinkVariant !== undefined && drinkVariant !== null) {
                const target = drink || itemId;
                const allowedSet = typeof target === 'string' ? DRINK_VARIANTS[target] : null;
                if (typeof drinkVariant !== 'string' || !allowedSet || !allowedSet.has(drinkVariant)) {
                    return [false, 'INVALID_DRINK_ID', 0];
                }
            }

            if (itemId === 'menu_etudiant') {
                if (formatType !== 'solo' && formatType !== 'menu') {
                    return [false, 'INVALID_FORMAT', 0];
                }
                if (!mainDish || !rules.student_menu.eligible_main_dishes.includes(mainDish)) {
                    return [false, 'INVALID_STUDENT_MAIN', 0];
                }
                const studentDrinks = rules.student_menu.standard_drinks.concat(rules.student_menu.upgraded_drinks);
                if (!drink || !studentDrinks.includes(drink)) {
                    return [false, 'INVALID_DRINK_ID', 0];
                }
            } else {
                const item = itemsMap[itemId];
                if (formatType !== 'solo' && formatType !== 'menu') {
                    return [false, 'INVALID_FORMAT', 0];
                }
                const isInherentMenu = INHERENT_MENU_ITEMS.has(itemId);
                if (formatType === 'menu') {
                    if (!itemsWithMenuFormat.has(itemId) && !isInherentMenu) {
                        return [false, 'INVALID_FORMAT', 0];
                    }
                    if (!drink) return [false, 'MISSING_DRINK_IN_MENU', 0];
                    if (!REGULAR_MENU_INCLUDED_DRINKS.has(drink)) {
                        return [false, 'INVALID_DRINK_ID', 0];
                    }
                } else {
                    if (drink) return [false, 'INVALID_FORMAT', 0];
                    if (isInherentMenu) return [false, 'INVALID_FORMAT', 0];
                    if (item.price_solo === undefined && item.price === undefined) {
                        return [false, 'INVALID_FORMAT', 0];
                    }
                }
            }

            if (drink && itemId !== 'menu_etudiant' && !validDrinkIds.has(drink)) {
                return [false, 'INVALID_DRINK_ID', 0];
            }

            if (!Array.isArray(sauces) || !Array.isArray(supplements) || !Array.isArray(meats)) {
                return [false, 'INVALID_ITEM', 0];
            }

            for (const s of sauces) {
                if (!Object.prototype.hasOwnProperty.call(saucesMap, s)) return [false, 'INVALID_SAUCE_ID', 0];
            }
            for (const supp of supplements) {
                if (!Object.prototype.hasOwnProperty.call(supplementsMap, supp)) return [false, 'INVALID_SUPPLEMENT_ID', 0];
            }
            if (sauceForbiddenItems.has(itemId) && sauces.length > 0) {
                return [false, 'SAUCES_NOT_ALLOWED', 0];
            }

            if (bread) {
                const breadRules = rules.bread_configuration[itemId];
                if (!breadRules) return [false, 'INVALID_BREAD_SELECTION', 0];
                const forbidden = breadRules.strictly_forbidden || [];
                const allowed = breadRules.allowed || [];
                if (forbidden.includes(bread) || !allowed.includes(bread)) {
                    return [false, 'INVALID_BREAD_SELECTION', 0];
                }
            }

            const mandatory = rules.mandatory_dish_options[itemId];
            if (mandatory) {
                const val = cartItem[mandatory.field];
                if (mandatory.required && !val) return [false, 'MISSING_MANDATORY_VARIANT', 0];
                if (val && !mandatory.options.includes(val)) return [false, 'INVALID_VARIANT_OPTION', 0];
            }

            let extraMeatsCents = 0;
            const tacosItems = rules.tacos_meat_selection.items;
            if (Object.prototype.hasOwnProperty.call(tacosItems, itemId)) {
                const reqCount = tacosItems[itemId].required_meats_count;
                const allowed = rules.tacos_meat_selection.allowed_meat_ids;
                if (meats.length < reqCount) return [false, 'INVALID_MEAT_COUNT', 0];
                for (const m of meats) {
                    if (typeof m !== 'string' || !allowed.includes(m)) return [false, 'INVALID_MEAT_ID', 0];
                }
                if (new Set(meats).size !== meats.length) return [false, 'INVALID_MEAT_COUNT', 0];
                extraMeatsCents = (meats.length - reqCount) * supplementsMap.extra_meat;
            }

            for (const suppId of supplements) {
                const suppRule = rules.supplements.find(s => s.id === suppId);
                if (suppRule && (suppRule.ineligible_items || []).includes(itemId)) {
                    return [false, 'INCOMPATIBLE_SUPPLEMENT', 0];
                }
            }

            let unitPriceCents = 0;
            if (itemId === 'menu_etudiant') {
                unitPriceCents = rules.student_menu.base_price_cents;
                if (rules.student_menu.upgraded_drinks.includes(drink)) {
                    unitPriceCents += rules.student_menu.drink_upgrade_fee_cents;
                }
            } else {
                const item = itemsMap[itemId];
                if (formatType === 'menu' && item.price_menu !== undefined) {
                    unitPriceCents = Math.round(item.price_menu * 100);
                } else if (formatType === 'solo' && item.price_solo !== undefined) {
                    unitPriceCents = Math.round(item.price_solo * 100);
                } else if (item.price !== undefined) {
                    unitPriceCents = Math.round(item.price * 100);
                }
            }

            let extraSaucesCents = 0;
            if (NO_FREE_SAUCE_ITEMS.has(itemId)) {
                extraSaucesCents = sauces.length * extraSaucePriceCents;
            } else if (!sauceForbiddenItems.has(itemId) && sauces.length > freeSaucesCount) {
                extraSaucesCents = (sauces.length - freeSaucesCount) * extraSaucePriceCents;
            }

            let supplementsCents = 0;
            for (const s of supplements) supplementsCents += supplementsMap[s] || 0;

            const lineTotalCents = (unitPriceCents + extraSaucesCents + supplementsCents + extraMeatsCents) * portions;
            return [true, null, lineTotalCents];
        }

        function calculateCart(itemsList) {
            if (!Array.isArray(itemsList) || itemsList.length === 0) {
                return [false, Array.isArray(itemsList) ? 'EMPTY_CART' : 'INVALID_CART', 0, []];
            }
            let grandTotal = 0;
            const results = [];
            for (const ci of itemsList) {
                if (!isPlainObject(ci)) return [false, 'INVALID_ITEM', 0, []];
                if (!Object.prototype.hasOwnProperty.call(ci, 'item_id')) return [false, 'UNKNOWN_ITEM', 0, []];
                const [ok, err, total] = validateAndCalculateItem(ci);
                if (!ok) return [false, err, 0, []];
                grandTotal += total;
                results.push({ item_id: ci.item_id, line_total_cents: total });
            }
            return [true, null, grandTotal, results];
        }

        function localized(key) {
            if (Object.prototype.hasOwnProperty.call(DRINK_VARIANT_LABELS, key)) {
                return { ...DRINK_VARIANT_LABELS[key] };
            }
            if (Object.prototype.hasOwnProperty.call(EXTRA_LABELS, key)) {
                return { ...EXTRA_LABELS[key] };
            }
            if (Object.prototype.hasOwnProperty.call(itemsMap, key)) {
                const n = itemsMap[key].name;
                return typeof n === 'object' ? { ...n } : { fr: n };
            }
            if (Object.prototype.hasOwnProperty.call(saucesMap, key)) {
                const n = saucesMap[key].name;
                return typeof n === 'object' ? { ...n } : { fr: n };
            }
            const supp = db.supplements.find(s => s.id === key);
            if (supp) return typeof supp.name === 'object' ? { ...supp.name } : { fr: supp.name };
            return { fr: String(key).replace(/_/g, ' ') };
        }

        function readOrders(storage) {
            if (!storage) return [];
            try {
                const raw = storage.getItem(DEMO_STORAGE_KEY);
                const parsed = raw ? JSON.parse(raw) : [];
                return Array.isArray(parsed) ? parsed : [];
            } catch (e) {
                return [];
            }
        }

        function writeOrders(storage, orders) {
            if (!storage) return;
            try {
                storage.setItem(DEMO_STORAGE_KEY, JSON.stringify(orders));
            } catch (e) {
                console.warn('Could not persist demo orders:', e);
            }
        }

        function decorateOrder(order, allOrders) {
            if (!order) return null;
            const out = { ...order, items: order.items.map(i => ({ ...i })) };
            out.grand_total_formatted = `${(out.grand_total_cents / 100).toFixed(2)} €`;
            let ahead = null, wait = null, position = null;
            if (out.payment_status === 'success') {
                if (!ACTIVE_STATUSES.has(out.status)) {
                    ahead = 0; wait = 0; position = 0;
                } else {
                    const earlier = allOrders.filter(o =>
                        o.payment_status === 'success' &&
                        o.order_number !== null &&
                        o.order_number < out.order_number &&
                        ACTIVE_STATUSES.has(o.status)
                    );
                    ahead = earlier.length;
                    position = ahead + 1;
                    const portionsSum = out.items.reduce((sum, i) => sum + (i.portions || 1), 0);
                    const own = Math.max(4, Math.min(20, 4 + portionsSum * 2));
                    wait = out.estimated_wait_minutes !== null && out.estimated_wait_minutes !== undefined
                        ? out.estimated_wait_minutes
                        : own + ahead * 5;
                }
            }
            out.orders_ahead = ahead;
            out.position_in_queue = position;
            out.estimated_wait_minutes = wait;
            return out;
        }

        function createOrderManager(storage) {
            let memoryOrders = null;
            const load = () => storage ? readOrders(storage) : (memoryOrders || []);
            const save = orders => {
                if (storage) writeOrders(storage, orders);
                else memoryOrders = orders;
            };

            function createOrder(items, channel = 'web', customerName = '', customerPhone = '', specialInstructions = '', fulfillment = 'pickup', deliveryAddress = '') {
                if (!Array.isArray(items) || items.length < 1 || items.length > 100) {
                    return { success: false, error: 'INVALID_CART' };
                }
                for (const item of items) {
                    if (!isPlainObject(item)) return { success: false, error: 'INVALID_ITEM' };
                    for (const k of ['sauces', 'supplements', 'meats']) {
                        if (item[k] !== undefined && item[k] !== null && !Array.isArray(item[k])) {
                            return { success: false, error: 'INVALID_ITEM' };
                        }
                    }
                    if (typeof item.portions === 'number' && Number.isInteger(item.portions) && item.portions > 100) {
                        return { success: false, error: 'INVALID_PORTIONS' };
                    }
                }
                const [ok, err, total, results] = calculateCart(items);
                if (!ok) return { success: false, error: err };
                if (!['web', 'telegram', 'whatsapp'].includes(channel)) {
                    return { success: false, error: 'INVALID_CHANNEL' };
                }
                const safeFulfillment = fulfillment === 'delivery' ? 'delivery' : 'pickup';
                const safeAddress = String(deliveryAddress || '').trim().slice(0, 250);
                if (safeFulfillment === 'delivery' && !safeAddress) {
                    return { success: false, error: 'MISSING_ADDRESS' };
                }

                const fries = (db.meta && db.meta.fries) || {};
                const snapshots = items.map((item, idx) => {
                    const row = {};
                    for (const k of ORDER_FIELDS) {
                        if (item[k] !== undefined) row[k] = item[k];
                    }
                    row.portions = item.portions || 1;
                    row.name = localized(item.item_id);
                    row.item_name = row.name.fr || item.item_id;
                    row.line_total_cents = results[idx].line_total_cents;
                    const options = [];
                    for (const k of ['bread', 'meats', 'variant', 'third_meat', 'drink', 'drink_variant', 'sauces', 'supplements', 'tiramisu_flavor', 'main_dish']) {
                        if (k === 'drink' && item.drink_variant) continue;
                        const val = item[k];
                        const list = Array.isArray(val) ? val : (val ? [val] : []);
                        for (const v of list) options.push(localized(v));
                    }
                    if ((fries.in_filling || []).includes(item.item_id)) {
                        options.push(fries.labels.filling);
                    }
                    if ((fries.as_side || []).includes(item.item_id) ||
                        (fries.menu_side && item.format === 'menu' && itemsWithMenuFormat.has(item.item_id))) {
                        options.push(fries.labels.side);
                    }
                    if (item.no_onions) {
                        options.push({ ...NO_ONIONS_LABEL });
                    }
                    row.options_names = options;
                    return row;
                });

                const now = new Date().toISOString();
                const order = {
                    id: uuid4(),
                    order_number: null,
                    items: snapshots,
                    grand_total_cents: total,
                    status: 'awaiting_payment',
                    payment_method: null,
                    payment_status: 'pending',
                    payment_id: 'pay_' + hex32(),
                    channel,
                    fulfillment: safeFulfillment,
                    delivery_address: safeAddress,
                    customer_name: String(customerName || '').trim().slice(0, 120),
                    customer_phone: String(customerPhone || '').trim().slice(0, 40),
                    special_instructions: String(specialInstructions || '').trim().slice(0, 500),
                    estimated_wait_minutes: null,
                    created_at: now,
                    updated_at: now,
                    paid_at: null,
                    preparation_started_at: null,
                    ready_at: null,
                    collected_at: null,
                    cancelled_at: null
                };
                const orders = load();
                orders.push(order);
                save(orders);
                return { success: true, order: decorateOrder(order, orders) };
            }

            function processPayment(paymentId, method, demoResult) {
                if (!['online', 'on_site'].includes(method) ||
                    !['success', 'declined', 'cancelled', 'pending'].includes(demoResult)) {
                    return { success: false, error: 'INVALID_PAYMENT' };
                }
                if ((method === 'online' && demoResult === 'pending') ||
                    (method === 'on_site' && !['pending', 'success'].includes(demoResult))) {
                    return { success: false, error: 'INVALID_PAYMENT' };
                }
                const orders = load();
                const order = orders.find(o => o.payment_id === paymentId);
                if (!order) return { success: false, error: 'ORDER_NOT_FOUND' };
                if (order.payment_status === 'success') {
                    return { success: true, order: decorateOrder(order, orders) };
                }
                if (order.status !== 'awaiting_payment') {
                    return { success: false, error: 'INVALID_STATUS' };
                }
                const now = new Date().toISOString();
                if (demoResult === 'success') {
                    if (method === 'on_site' && order.payment_method !== 'on_site') {
                        return { success: false, error: 'INVALID_PAYMENT' };
                    }
                    const maxNum = orders.reduce((m, o) => o.order_number && o.order_number > m ? o.order_number : m, 0);
                    order.order_number = maxNum + 1;
                    order.payment_method = method;
                    order.payment_status = 'success';
                    order.status = 'awaiting_preparation';
                    order.paid_at = now;
                    order.updated_at = now;
                } else {
                    order.payment_method = method;
                    order.payment_status = demoResult;
                    order.updated_at = now;
                }
                save(orders);
                return { success: true, order: decorateOrder(order, orders) };
            }

            function getOrder(orderId) {
                const orders = load();
                const found = orders.find(o => o.id === orderId);
                return found ? decorateOrder(found, orders) : null;
            }

            function getKitchenOrders() {
                const orders = load();
                return orders
                    .filter(o =>
                        (o.payment_status === 'success' && ['awaiting_preparation', 'in_preparation', 'ready'].includes(o.status)) ||
                        (o.payment_method === 'on_site' && o.payment_status === 'pending' && o.status === 'awaiting_payment')
                    )
                    .sort((a, b) => {
                        const aNull = a.order_number === null || a.order_number === undefined ? 1 : 0;
                        const bNull = b.order_number === null || b.order_number === undefined ? 1 : 0;
                        if (aNull !== bNull) return aNull - bNull;
                        if (a.order_number !== b.order_number) return (a.order_number || 0) - (b.order_number || 0);
                        return String(a.created_at).localeCompare(String(b.created_at));
                    })
                    .map(o => decorateOrder(o, orders));
            }

            function updateOrderStatus(orderId, newStatus, staffAdjustedWait = null) {
                if (staffAdjustedWait !== null && staffAdjustedWait !== undefined &&
                    (typeof staffAdjustedWait !== 'number' || !Number.isInteger(staffAdjustedWait) ||
                        staffAdjustedWait < 0 || staffAdjustedWait > 120)) {
                    return { success: false, error: 'INVALID_WAIT' };
                }
                const transitions = {
                    awaiting_preparation: ['in_preparation', 'cancelled'],
                    in_preparation: ['ready', 'cancelled'],
                    ready: ['collected']
                };
                const times = {
                    in_preparation: 'preparation_started_at',
                    ready: 'ready_at',
                    collected: 'collected_at',
                    cancelled: 'cancelled_at'
                };
                const orders = load();
                const order = orders.find(o => o.id === orderId);
                if (!order) return { success: false, error: 'ORDER_NOT_FOUND' };
                if (order.payment_status !== 'success') return { success: false, error: 'PAYMENT_REQUIRED' };
                const old = order.status;
                if (!transitions[old] || (newStatus !== old && !transitions[old].includes(newStatus))) {
                    return { success: false, error: 'INVALID_STATUS' };
                }
                const now = new Date().toISOString();
                order.status = newStatus;
                order.updated_at = now;
                order.estimated_wait_minutes = staffAdjustedWait === undefined ? null : staffAdjustedWait;
                if (newStatus !== old && times[newStatus]) {
                    order[times[newStatus]] = now;
                }
                save(orders);
                return { success: true, order: decorateOrder(order, orders) };
            }

            function getCustomerQueueInfo(orderId, lang = 'fr') {
                const order = getOrder(orderId);
                if (!order) return { success: false, error: 'ORDER_NOT_FOUND' };
                delete order.payment_id;
                const dict = STATUS_TRANSLATIONS[lang] || STATUS_TRANSLATIONS.fr;
                order.status_label = dict[order.status] || order.status;
                return { success: true, ...order };
            }

            function prepareMessage(orderId, lang = 'fr') {
                const order = getOrder(orderId);
                if (!order) return '';
                const safeLang = STATUS_TRANSLATIONS[lang] ? lang : 'fr';
                const captions = {
                    fr: ['Commande démo', 'Total', 'Paiement simulé', 'En attente de paiement', 'Client', 'Mode', 'Adresse', 'Commentaire'],
                    en: ['Demo order', 'Total', 'Simulated payment', 'Awaiting payment', 'Customer', 'Mode', 'Address', 'Note'],
                    es: ['Pedido de prueba', 'Total', 'Pago simulado', 'Esperando pago', 'Cliente', 'Modalidad', 'Dirección', 'Comentario'],
                    ar: ['طلب تجريبي', 'المجموع', 'دفع تجريبي', 'في انتظار الدفع', 'العميل', 'الطريقة', 'العنوان', 'ملاحظة'],
                    ru: ['Демонстрационный заказ', 'Итого', 'Тестовая оплата', 'Ожидает оплаты', 'Клиент', 'Способ', 'Адрес', 'Комментарий']
                };
                const [title, total, paid, pending, clientLabel, modeLabel, addrLabel, noteLabel] = captions[safeLang];
                const lines = [
                    `M’RESTO — ${title}` + (order.order_number ? ` #${order.order_number}` : ''),
                    `${total}: ${(order.grand_total_cents / 100).toFixed(2)} EUR`,
                    order.payment_status === 'success' ? paid : pending,
                    STATUS_TRANSLATIONS[safeLang][order.status]
                ];
                if (order.customer_name) lines.push(`${clientLabel}: ${order.customer_name}`);
                if (order.fulfillment) {
                    const fm = (FULFILLMENT_LABELS[order.fulfillment] || FULFILLMENT_LABELS.pickup)[safeLang];
                    lines.push(`${modeLabel}: ${fm}`);
                }
                if (order.fulfillment === 'delivery' && order.delivery_address) {
                    lines.push(`${addrLabel}: ${order.delivery_address}`);
                }
                if (order.special_instructions) {
                    lines.push(`${noteLabel}: ${order.special_instructions}`);
                }
                for (const item of order.items) {
                    const name = (item.name && item.name[safeLang]) || item.item_name;
                    const options = (item.options_names || []).map(o => o[safeLang] || o.fr || '').filter(Boolean).join(', ');
                    lines.push(`${item.portions} × ${name}` + (options ? ` (${options})` : ''));
                }
                return lines.join('\n');
            }

            return {
                createOrder,
                processPayment,
                getOrder,
                getKitchenOrders,
                updateOrderStatus,
                getCustomerQueueInfo,
                prepareMessage
            };
        }

        function getDrinks() {
            const excluded = new Set(['baklava', 'tiramisu']);
            return drinksCat.items.filter(d => !excluded.has(d.id));
        }

        function getBreadOptions(itemId) {
            const cfg = rules.bread_configuration[itemId];
            if (!cfg) return { allowed: [], default: null, forbidden: [] };
            return {
                allowed: (cfg.allowed || []).map(b => BREAD_DETAILS[b]).filter(Boolean),
                default: cfg.default || null,
                forbidden: cfg.strictly_forbidden || []
            };
        }

        function getMeatOptions(itemId) {
            const tacos = rules.tacos_meat_selection;
            if (!tacos.items[itemId]) return { allowed: [], required_count: 0 };
            return {
                allowed: (tacos.allowed_meat_ids || []).map(m => MEAT_DETAILS[m]).filter(Boolean),
                required_count: tacos.items[itemId].required_meats_count,
                extra_meat_price_cents: supplementsMap.extra_meat
            };
        }

        function getVariants(itemId) {
            const opt = rules.mandatory_dish_options[itemId];
            if (!opt) return { field: null, options: [], required: false };
            return {
                field: opt.field,
                options: (opt.options || []).map(v => VARIANT_DETAILS[v]).filter(Boolean),
                required: opt.required !== undefined ? opt.required : true
            };
        }

        function getStudentMenu() {
            const st = rules.student_menu;
            return {
                base_price_cents: st.base_price_cents || 1000,
                eligible_main_dishes: (st.eligible_main_dishes || []).map(id => itemsMap[id]).filter(Boolean),
                standard_drinks: st.standard_drinks || [],
                upgraded_drinks: st.upgraded_drinks || [],
                drink_upgrade_fee_cents: st.drink_upgrade_fee_cents || 100
            };
        }

        function getErrorMessage(code, lang = 'fr') {
            const extraErrors = {
                MISSING_ADDRESS: {
                    fr: 'Veuillez indiquer une adresse de livraison.',
                    en: 'Please enter a delivery address.',
                    ru: 'Пожалуйста, укажите адрес доставки.',
                    ar: 'يرجى إدخال عنوان التوصيل.',
                    es: 'Por favor, indica una dirección de entrega.'
                }
            };
            const errors = (rulesData.i18n_catalog && rulesData.i18n_catalog.error_codes) || {};
            const entry = errors[code] || extraErrors[code];
            if (!entry) return code;
            return entry[lang] || entry.fr || code;
        }

        return {
            validateAndCalculateItem,
            calculateCart,
            createOrderManager,
            getDrinks,
            getBreadOptions,
            getMeatOptions,
            getVariants,
            getStudentMenu,
            getErrorMessage,
            getTiramisuFlavors: () => TIRAMISU_FLAVORS,
            getStatusTranslations: lang => STATUS_TRANSLATIONS[lang] || STATUS_TRANSLATIONS.fr
        };
    }

    const exported = { createEngine, STATUS_TRANSLATIONS, DEMO_STORAGE_KEY };
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = exported;
    }
    if (typeof window === 'undefined' || typeof window.fetch !== 'function') {
        return;
    }

    window.MrestoDemoEngine = exported;

    const nativeFetch = window.fetch.bind(window);
    let dataPromise = null;
    let modePromise = null;

    function isKnownStaticHost() {
        if (window.MRESTO_FORCE_STATIC === true) return true;
        if (location.protocol === 'file:') return true;
        if (new URLSearchParams(location.search).get('static') === '1') return true;
        return /\.(github\.io|pages\.dev|netlify\.app|vercel\.app)$/i.test(location.hostname);
    }

    async function shouldUseStaticMode() {
        if (isKnownStaticHost()) return true;
        if (!modePromise) {
            modePromise = (async () => {
                const controller = typeof AbortController === 'function' ? new AbortController() : null;
                const timer = controller ? setTimeout(() => controller.abort(), 700) : null;
                try {
                    const res = await nativeFetch('/health', {
                        method: 'GET',
                        cache: 'no-store',
                        signal: controller ? controller.signal : undefined
                    });
                    if (!res.ok) return true;
                    const ct = res.headers.get('content-type') || '';
                    if (!ct.includes('application/json')) return true;
                    const json = await res.json();
                    return !(json && json.success && json.mode === 'demo');
                } catch (e) {
                    return true;
                } finally {
                    if (timer) clearTimeout(timer);
                }
            })();
        }
        return modePromise;
    }

    async function loadStaticContext() {
        if (!dataPromise) {
            dataPromise = Promise.all([
                nativeFetch('./menu_cart_db.json').then(r => r.json()),
                nativeFetch('./cart_rules.json').then(r => r.json())
            ]).then(([db, rules]) => {
                const engine = createEngine(db, rules);
                const orders = engine.createOrderManager(window.localStorage);
                return { db, rules, engine, orders };
            });
        }
        return dataPromise;
    }

    function jsonResponse(data, status = 200) {
        return new Response(JSON.stringify(data), {
            status,
            headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
        });
    }

    function readHeader(init, request, name) {
        const target = name.toLowerCase();
        if (init && init.headers) {
            if (init.headers instanceof Headers) return init.headers.get(name) || '';
            if (Array.isArray(init.headers)) {
                const pair = init.headers.find(([k]) => String(k).toLowerCase() === target);
                return pair ? String(pair[1]) : '';
            }
            for (const [k, v] of Object.entries(init.headers)) {
                if (k.toLowerCase() === target) return String(v || '');
            }
        }
        if (request && request.headers) return request.headers.get(name) || '';
        return '';
    }

    async function readJsonBody(init, request) {
        if (init && typeof init.body === 'string') return JSON.parse(init.body);
        if (request) return await request.clone().json();
        throw new Error('EMPTY_BODY');
    }

    function isStaffAuthorized(init, request) {
        return readHeader(init, request, 'X-Demo-Staff') === DEMO_STAFF_PIN;
    }

    async function handleDemoRequest(url, method, init, request) {
        const ctx = await loadStaticContext();
        const { db, rules, engine, orders } = ctx;
        const path = url.pathname;
        const q = url.searchParams;
        const arg = (k, def = '') => q.has(k) ? q.get(k) : def;

        if (method === 'GET') {
            if (path === '/health') {
                return jsonResponse({ success: true, mode: 'static-demo', release: '1.2.0' });
            }
            if (['/api/orders/create', '/api/orders/pay', '/api/orders/update_status'].includes(path)) {
                return jsonResponse({ success: false, error: 'METHOD_NOT_ALLOWED' }, 405);
            }
            if (path === '/api/orders/kitchen') {
                if (!isStaffAuthorized(init, request)) {
                    return jsonResponse({ success: false, error: 'STAFF_AUTH_REQUIRED' }, 403);
                }
                return jsonResponse({ success: true, orders: orders.getKitchenOrders() });
            }
            if (path === '/api/orders/status') {
                const order = orders.getOrder(arg('order_id'));
                return jsonResponse(order ? { success: true, order } : { success: false, error: 'ORDER_NOT_FOUND' });
            }
            if (path === '/api/orders/track') {
                return jsonResponse(orders.getCustomerQueueInfo(arg('order_id'), arg('lang', 'fr')));
            }
            if (path === '/api/orders/draft_message') {
                const message = orders.prepareMessage(arg('order_id'), arg('lang', 'fr'));
                return jsonResponse({ success: Boolean(message), message });
            }
            if (path === '/api/status_translations') {
                return jsonResponse({ success: true, translations: engine.getStatusTranslations(arg('lang', 'fr')) });
            }
            const simpleRoutes = {
                '/api/menu': () => db,
                '/api/rules': () => rules,
                '/api/drinks': () => engine.getDrinks(),
                '/api/sauces': () => db.sauces,
                '/api/supplements': () => db.supplements,
                '/api/tiramisu_flavors': () => engine.getTiramisuFlavors(),
                '/api/student_menu': () => engine.getStudentMenu()
            };
            if (simpleRoutes[path]) return jsonResponse(simpleRoutes[path]());
            if (path === '/api/bread_options') return jsonResponse(engine.getBreadOptions(arg('item_id')));
            if (path === '/api/meat_options') return jsonResponse(engine.getMeatOptions(arg('item_id')));
            if (path === '/api/variants') return jsonResponse(engine.getVariants(arg('item_id')));
            if (path === '/api/error_message') return jsonResponse(engine.getErrorMessage(arg('code'), arg('lang', 'fr')));
            return jsonResponse({ success: false, error: 'NOT_FOUND' }, 404);
        }

        if (method === 'POST') {
            let data;
            try {
                data = await readJsonBody(init, request);
                if (!isPlainObject(data)) throw new Error('INVALID');
            } catch (e) {
                return jsonResponse({ success: false, error: 'INVALID_JSON' }, 400);
            }

            if (path === '/api/validate') {
                const [ok, err, cents] = engine.validateAndCalculateItem(data);
                return jsonResponse({
                    success: ok,
                    error: err,
                    total_cents: cents,
                    total_formatted: `${(cents / 100).toFixed(2)} €`
                });
            }
            if (path === '/api/calculate') {
                const [ok, err, cents, items] = engine.calculateCart(data.items);
                return jsonResponse({
                    success: ok,
                    error: err,
                    grand_total_cents: cents,
                    items,
                    grand_total_formatted: `${(cents / 100).toFixed(2)} €`
                });
            }
            if (path === '/api/orders/create') {
                return jsonResponse(orders.createOrder(
                    data.items,
                    data.channel || 'web',
                    data.customer_name || '',
                    data.customer_phone || '',
                    data.special_instructions || '',
                    data.fulfillment || 'pickup',
                    data.delivery_address || ''
                ));
            }
            if (path === '/api/orders/pay') {
                const methodVal = data.method;
                const outcome = data.demo_result;
                if (methodVal === 'on_site' && outcome !== 'pending' && !isStaffAuthorized(init, request)) {
                    return jsonResponse({ success: false, error: 'STAFF_AUTH_REQUIRED' }, 403);
                }
                return jsonResponse(orders.processPayment(data.payment_id, methodVal, outcome));
            }
            if (path === '/api/orders/update_status') {
                if (!isStaffAuthorized(init, request)) {
                    return jsonResponse({ success: false, error: 'STAFF_AUTH_REQUIRED' }, 403);
                }
                return jsonResponse(orders.updateOrderStatus(data.order_id, data.status, data.staff_adjusted_wait));
            }
            return jsonResponse({ success: false, error: 'NOT_FOUND' }, 404);
        }

        return jsonResponse({ success: false, error: 'METHOD_NOT_ALLOWED' }, 405);
    }

    window.fetch = async function (input, init) {
        const request = input instanceof Request ? input : null;
        const rawUrl = typeof input === 'string' ? input : (request ? request.url : String(input));
        let url;
        try {
            url = new URL(rawUrl, location.href);
        } catch (e) {
            return nativeFetch(input, init);
        }
        const isApi = url.pathname === '/health' || url.pathname.startsWith('/api/');
        if (!isApi) return nativeFetch(input, init);

        const staticMode = await shouldUseStaticMode();
        if (!staticMode) return nativeFetch(input, init);

        const method = ((init && init.method) || (request && request.method) || 'GET').toUpperCase();
        return handleDemoRequest(url, method, init, request);
    };
})(typeof globalThis !== 'undefined' ? globalThis : window);

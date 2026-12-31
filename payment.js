/**
 * M'RESTO Payment Page
 * Handles demo payment flow
 */

(function() {
    'use strict';
    
    // State
    let currentOrder = null;
    let currentLang = 'fr';
    let selectedMethod = 'on_site';
    let selectedDemoResult = 'success';
    
    // DOM Elements
    const elements = {
        orderNumber: null,
        orderItems: null,
        orderTotal: null,
        methodOnSite: null,
        methodOnline: null,
        onlineDemoPanel: null,
        onSiteNotice: null,
        demoButtons: null,
        confirmOnSite: null,
        payButton: null,
        backToCart: null,
        processingState: null,
        resultState: null,
        actionButtons: null,
    };
    
    // Initialize
    document.addEventListener('DOMContentLoaded', async function() {
        cacheElements();
        await initI18n();
        setupEventListeners();
        updateMethodUI();
        loadOrderFromUrl();
    });
    
    function cacheElements() {
        elements.orderNumber = document.getElementById('orderNumber');
        elements.orderItems = document.getElementById('orderItems');
        elements.orderTotal = document.getElementById('orderTotal');
        elements.methodOnSite = document.getElementById('methodOnSite');
        elements.methodOnline = document.getElementById('methodOnline');
        elements.onlineDemoPanel = document.getElementById('onlineDemoPanel');
        elements.onSiteNotice = document.getElementById('onSiteNotice');
        elements.demoButtons = document.querySelectorAll('.demo-btn');
        elements.confirmOnSite = document.getElementById('confirmOnSite');
        elements.payButton = document.getElementById('payButton');
        elements.backToCart = document.getElementById('backToCart');
        elements.processingState = document.getElementById('processingState');
        elements.resultState = document.getElementById('resultState');
        elements.actionButtons = document.getElementById('actionButtons');
    }
    
    async function initI18n() {
        // Load translations from scripts.js if available
        if (window.MrestoI18n) {
            currentLang = window.MrestoI18n.getCurrentLang();
            window.MrestoI18n.translatePage();
        } else {
            // Fallback: apply data-i18n attributes manually
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (window.translations && window.translations[currentLang] && window.translations[currentLang][key]) {
                    el.textContent = window.translations[currentLang][key];
                }
            });
        }
    }
    
    function setupEventListeners() {
        // Payment method selection
        elements.methodOnSite.addEventListener('change', () => {
            if (elements.methodOnSite.checked) {
                selectedMethod = 'on_site';
                updateMethodUI();
            }
        });
        
        elements.methodOnline.addEventListener('change', () => {
            if (elements.methodOnline.checked) {
                selectedMethod = 'online';
                updateMethodUI();
            }
        });
        
        // Demo result buttons
        elements.demoButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                selectedDemoResult = btn.dataset.result;
                elements.demoButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
        
        // Action buttons
        elements.confirmOnSite.addEventListener('click', handleOnSiteConfirm);
        elements.payButton.addEventListener('click', handlePay);
        elements.backToCart.addEventListener('click', () => {
            location.href='index.html';
        });
        
        // Language change
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                currentLang = btn.dataset.lang;
                document.documentElement.lang = currentLang;
                document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
                if (window.MrestoI18n) {
                    window.MrestoI18n.setLang(currentLang);
                }
                renderOrder();
            });
        });
    }
    
    function updateMethodUI() {
        if (selectedMethod === 'online') {
            elements.payButton.classList.remove('hidden');
            elements.onlineDemoPanel.classList.remove('hidden');
            elements.onSiteNotice.classList.add('hidden');
            elements.payButton.textContent = getTranslation('payment.confirm') || 'Confirmer le paiement';
        } else {
            elements.payButton.classList.add('hidden');
            elements.onlineDemoPanel.classList.add('hidden');
            elements.onSiteNotice.classList.remove('hidden');
            elements.payButton.textContent = getTranslation('payment.on_site.confirm');
        }
    }
    
    function loadOrderFromUrl() {
        const params = new URLSearchParams(window.location.search);
        const orderId = params.get('order');
        
        if (!orderId) {
            showError(getTranslation('payment.error.no_order') || 'Aucune commande spécifiée');
            return;
        }
        
        fetchOrder(orderId);
    }
    
    async function fetchOrder(orderId) {
        try {
            const response = await fetch(`/api/orders/status?order_id=${encodeURIComponent(orderId)}`);
            const data = await response.json();
            
            if (data.success && data.order) {
                currentOrder = data.order;
                if(currentOrder.payment_status==='success') {
                    location.replace(`track.html?order=${currentOrder.id}&lang=${currentLang}`); return;
                }
                renderOrder();
            } else {
                showError(data.error || getTranslation('payment.error.not_found') || 'Commande non trouvée');
            }
        } catch (error) {
            console.error('Error fetching order:', error);
            showError(getTranslation('payment.error.network') || 'Erreur de connexion');
        }
    }
    
    function renderOrder() {
        if (!currentOrder) return;
        
        elements.orderNumber.textContent = currentOrder.order_number ?? '—';
        
        // Render items
        elements.orderItems.innerHTML = currentOrder.items.map(item => `
            <div class="order-item-row">
                <div class="order-item-info">
                    <span class="order-item-name">${formatItemName(item)}</span>
                    <span class="order-item-meta">${formatItemMeta(item)}</span>
                </div>
                <span class="order-item-price">${formatPrice(item.line_total_cents || calculateItemPrice(item))}</span>
            </div>
        `).join('');
        
        // Render total
        elements.orderTotal.textContent = formatPrice(currentOrder.grand_total_cents);
    }
    
    function formatItemName(item) {
        return MrestoFinal.name(item,currentLang);
    }
    
    function formatItemMeta(item) {
        return MrestoFinal.meta(item,currentLang);
    }
    
    function calculateItemPrice(item) {
        // This is a fallback - actual prices come from server
        return 0;
    }
    
    function formatPrice(cents) {
        return getCurrencyFormatter(currentLang).format(cents/100);
    }
    
    async function handleOnSiteConfirm() {
        if (!currentOrder) return;
        
        setProcessing(true);
        
        try {
            // Create payment for on-site (will be confirmed by staff later)
            const response = await fetch('/api/orders/pay', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    payment_id: currentOrder.payment_id,
                    method: 'on_site',
                    demo_result: 'pending'
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                currentOrder = data.order;
                location.href = `track.html?order=${currentOrder.id}&lang=${currentLang}`;
            } else {
                showError(data.error || getTranslation('payment.error.failed') || 'Erreur lors de la confirmation');
            }
        } catch (error) {
            console.error('Error:', error);
            showError(getTranslation('payment.error.network') || 'Erreur de connexion');
        } finally {
            setProcessing(false);
        }
    }
    
    async function handlePay() {
        if (!currentOrder) return;
        
        if (selectedMethod === 'online') {
            await processOnlinePayment();
        } else {
            await handleOnSiteConfirm();
        }
    }
    
    async function processOnlinePayment() {
        setProcessing(true);
        
        try {
            const response = await fetch('/api/orders/pay', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    payment_id: currentOrder.payment_id,
                    method: 'online',
                    demo_result: selectedDemoResult
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                currentOrder=data.order || currentOrder;
                if (currentOrder.payment_status === 'success') {
                    showSuccess(
                        getTranslation('payment.demo.success') || 'Paiement réussi !',
                        getTranslation('payment.demo.success_desc') || 'Votre commande est confirmée et envoyée en cuisine.',
                        currentOrder
                    );
                } else if (selectedDemoResult === 'declined') {
                    showError(
                        getTranslation('payment.demo.declined_title') || 'Paiement refusé',
                        getTranslation('payment.demo.declined_desc') || 'Votre paiement a été refusé. Veuillez réessayer ou choisir un autre mode de paiement.'
                    );
                } else if (selectedDemoResult === 'cancelled') {
                    showError(
                        getTranslation('payment.demo.cancelled_title') || 'Paiement annulé',
                        getTranslation('payment.demo.cancelled_desc') || 'Vous avez annulé le paiement. Votre commande n\'a pas été envoyée en cuisine.'
                    );
                }
            } else {
                showError(data.error || getTranslation('payment.error.failed') || 'Erreur lors du paiement');
            }
        } catch (error) {
            console.error('Error:', error);
            showError(getTranslation('payment.error.network') || 'Erreur de connexion');
        } finally {
            setProcessing(false);
        }
    }
    
    function setProcessing(isProcessing) {
        if (isProcessing) {
            elements.processingState.classList.remove('hidden');
            elements.actionButtons.classList.add('hidden');
            elements.resultState.classList.add('hidden');
        } else {
            elements.processingState.classList.add('hidden');
        }
    }
    
    function showSuccess(title, message, order) {
        elements.resultState.className = 'result-state success';
        elements.resultState.innerHTML = `
            <h3>${title}</h3>
            <p>${message}</p>
            <div class="result-details">
                <p><strong>${getTranslation('payment.order_ref') || '#'}</strong> #${order.order_number}</p>
                <p><strong>${getTranslation('payment.total') || 'Total'}</strong> ${formatPrice(order.grand_total_cents)}</p>
                <p><strong>${getTranslation('track.title') || ''}</strong> ${getStatusLabel(order.status)}</p>
            </div>
        `;
        elements.resultState.classList.remove('hidden');
        elements.actionButtons.classList.add('hidden');
        
        // Add track button
        const trackBtn = document.createElement('a');
        trackBtn.href = `track.html?order=${order.id}&lang=${currentLang}`;
        trackBtn.className = 'btn btn-primary';
        trackBtn.style.marginTop = 'var(--space-3)';
        trackBtn.style.display = 'inline-block';
        trackBtn.textContent = getTranslation('payment.track') || 'Suivre ma commande';
        elements.resultState.appendChild(trackBtn);
        
        // Add share buttons
        const shareDiv = document.createElement('div');
        shareDiv.className = 'share-buttons';
        shareDiv.style.marginTop = 'var(--space-3)';
        shareDiv.innerHTML = `
            <button type="button" class="btn btn-outline share-btn" onclick="shareTelegram('${order.id}')">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <span>Telegram</span>
            </button>
            <button type="button" class="btn btn-outline share-btn" onclick="shareWhatsApp('${order.id}')">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17 24L10 20v-8a2 2 0 012-2h6a2 2 0 012 2v8l-7 4zm-2-6v-8H7v8h8z"/></svg>
                <span>WhatsApp</span>
            </button>
        `;
        elements.resultState.appendChild(shareDiv);
    }
    
    function showError(title, message = '') {
        elements.resultState.className = 'result-state error';
        elements.resultState.innerHTML = `
            <h3>${title}</h3>
            ${message ? `<p>${message}</p>` : ''}
        `;
        elements.resultState.classList.remove('hidden');
        elements.actionButtons.classList.remove('hidden');
        elements.payButton.textContent = getTranslation('payment.retry') || 'Réessayer';
    }
    
    function getStatusLabel(status) {
        const labels = {
            'awaiting_payment': 'En attente de paiement',
            'payment_confirmed': 'Paiement confirmé',
            'awaiting_preparation': 'En attente de préparation',
            'in_preparation': 'En préparation',
            'ready': 'Prête',
            'collected': 'Retirée',
            'cancelled': 'Annulée',
        };
        return getTranslation('track.status.'+status) || labels[status] || status;
    }
    
    function getTranslation(key) {
        if (window.MrestoI18n) {
            return window.MrestoI18n.t(key);
        }
        if (window.translations && window.translations[currentLang]) {
            return window.translations[currentLang][key];
        }
        return null;
    }
    
    // Expose for share buttons
    window.shareTelegram = function(orderId) {
        fetch(`/api/orders/draft_message?order_id=${encodeURIComponent(orderId)}&lang=${currentLang}`)
            .then(r => r.json())
            .then(data => {
                if (data.success) {
                    const url = `https://t.me/share/url?url=${encodeURIComponent('')}&text=${encodeURIComponent(data.message)}`;
                    window.open(url, '_blank');
                }
            });
    };
    
    window.shareWhatsApp = function(orderId) {
        fetch(`/api/orders/draft_message?order_id=${encodeURIComponent(orderId)}&lang=${currentLang}`)
            .then(r => r.json())
            .then(data => {
                if (data.success) {
                    const url = `https://wa.me/?text=${encodeURIComponent(data.message)}`;
                    window.open(url, '_blank');
                }
            });
    };
})();
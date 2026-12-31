/**
 * M'RESTO Track Page
 * Handles order tracking and queue display
 */

(function() {
    'use strict';
    
    // State
    let currentOrder = null;
    let currentLang = 'fr';
    let statusPollInterval = null;
    
    // Status definitions in order
    const STATUS_STEPS = [
        { key: 'awaiting_payment', labelKey: 'track.status.awaiting_payment' },
        { key: 'payment_confirmed', labelKey: 'track.status.payment_confirmed' },
        { key: 'awaiting_preparation', labelKey: 'track.status.awaiting_preparation' },
        { key: 'in_preparation', labelKey: 'track.status.in_preparation' },
        { key: 'ready', labelKey: 'track.status.ready' },
        { key: 'collected', labelKey: 'track.status.collected' },
    ];
    
    // DOM Elements
    const elements = {
        orderNumber: null,
        statusTimeline: null,
        queueNumber: null,
        ordersAhead: null,
        estimatedTime: null,
        orderItems: null,
        orderTotal: null,
        shareTelegram: null,
        shareWhatsApp: null,
    };
    
    // Initialize
    document.addEventListener('DOMContentLoaded', async function() {
        cacheElements();
        await initI18n();
        setupEventListeners();
        loadOrderFromUrl();
        startPolling();
    });
    
    function cacheElements() {
        elements.orderNumber = document.getElementById('orderNumber');
        elements.statusTimeline = document.getElementById('statusTimeline');
        elements.queueNumber = document.getElementById('queueNumber');
        elements.ordersAhead = document.getElementById('ordersAhead');
        elements.estimatedTime = document.getElementById('estimatedTime');
        elements.orderItems = document.getElementById('orderItems');
        elements.orderTotal = document.getElementById('orderTotal');
        elements.shareTelegram = document.getElementById('shareTelegram');
        elements.shareWhatsApp = document.getElementById('shareWhatsApp');
    }
    
    async function initI18n() {
        if (window.MrestoI18n) {
            currentLang = window.MrestoI18n.getCurrentLang();
            window.MrestoI18n.translatePage();
        }
    }
    
    function setupEventListeners() {
        // Language change
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                currentLang = btn.dataset.lang;
                document.documentElement.lang = currentLang;
                document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
                if (window.MrestoI18n) {
                    window.MrestoI18n.setLang(currentLang);
                }
                if (currentOrder) {
                    renderAll();
                }
            });
        });
        
        // Share buttons
        elements.shareTelegram.addEventListener('click', () => shareTelegram(currentOrder?.id));
        elements.shareWhatsApp.addEventListener('click', () => shareWhatsApp(currentOrder?.id));
    }
    
    function loadOrderFromUrl() {
        const params = new URLSearchParams(window.location.search);
        const orderId = params.get('order');
        
        if (!orderId) {
            showError(getTranslation('track.error.no_order') || 'Aucune commande spécifiée');
            return;
        }
        
        fetchOrder(orderId);
    }
    
    async function fetchOrder(orderId) {
        try {
            const response = await fetch(`/api/orders/track?order_id=${encodeURIComponent(orderId)}&lang=${currentLang}`);
            const data = await response.json();
            
            if (data.success) {
                currentOrder = data;
                renderAll();
            } else {
                showError(data.error || getTranslation('track.error.not_found') || 'Commande non trouvée');
            }
        } catch (error) {
            console.error('Error fetching order:', error);
            showError(getTranslation('track.error.network') || 'Erreur de connexion');
        }
    }
    
    function startPolling() {
        // Poll every 15 seconds
        statusPollInterval = setInterval(() => {
            if (currentOrder?.id) {
                fetchOrder(currentOrder.id);
            }
        }, 4000);
    }
    
    function stopPolling() {
        if (statusPollInterval) {
            clearInterval(statusPollInterval);
            statusPollInterval = null;
        }
    }
    
    function renderAll() {
        if (!currentOrder) return;
        
        elements.orderNumber.textContent = currentOrder.order_number ?? '—';
        renderTimeline();
        renderQueueInfo();
        renderOrderDetails();
        const retry=document.getElementById('resumePayment');
        if(retry) {
            retry.hidden=currentOrder.payment_status==='success';
            retry.href=`payment.html?order=${currentOrder.id}&lang=${currentLang}`;
            retry.textContent=getTranslation('checkout.open');
        }
    }
    
    function renderTimeline() {
        if (!currentOrder) return;
        
        const currentStatus = currentOrder.status;
        const currentIndex = STATUS_STEPS.findIndex(s => s.key === currentStatus);
        
        elements.statusTimeline.innerHTML = STATUS_STEPS.map((step, index) => {
            let statusClass = '';
            if (index < currentIndex) statusClass = 'completed';
            else if (index === currentIndex) statusClass = 'active';
            
            if (currentStatus === 'cancelled' && index > 0) {
                statusClass = 'cancelled';
            }
            
            const label = getTranslation(step.labelKey) || step.key;
            const time = getStepTime(step.key);
            
            return `
                <div class="timeline-step ${statusClass}">
                    <div class="timeline-content">
                        <h3>${label}</h3>
                        ${time ? `<p class="timeline-time">${time}</p>` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }
    
    function getStepTime(stepKey) {
        const timeMap = {
            'awaiting_payment': currentOrder.created_at,
            'payment_confirmed': currentOrder.paid_at,
            'awaiting_preparation': currentOrder.paid_at,
            'in_preparation': currentOrder.preparation_started_at,
            'ready': currentOrder.ready_at,
            'collected': currentOrder.collected_at,
        };
        
        const isoTime = timeMap[stepKey];
        if (!isoTime) return null;
        
        try {
            const date = new Date(isoTime);
            return date.toLocaleTimeString(currentLang === 'ar' ? 'ar-SA' : currentLang, {
                hour: '2-digit',
                minute: '2-digit',
            });
        } catch {
            return null;
        }
    }
    
    function renderQueueInfo() {
        if (!currentOrder) return;
        
        elements.queueNumber.textContent = currentOrder.order_number ?? '—';
        elements.ordersAhead.textContent = currentOrder.orders_ahead ?? '—';
        
        if(currentOrder.estimated_wait_minutes == null) {
            elements.estimatedTime.textContent='—'; return;
        }
        const waitMinutes = currentOrder.estimated_wait_minutes;
        if (waitMinutes > 0) {
            const hours = Math.floor(waitMinutes / 60);
            const mins = waitMinutes % 60;
            if (hours > 0) {
                elements.estimatedTime.textContent = `${hours}h ${mins}min`;
            } else {
                elements.estimatedTime.textContent = `${mins} min`;
            }
        } else {
            elements.estimatedTime.textContent = getTranslation('track.soon') || 'Bientôt';
        }
    }
    
    function renderOrderDetails() {
        if (!currentOrder) return;
        
        elements.orderItems.innerHTML = currentOrder.items.map(item => `
            <div class="order-item-row">
                <div class="order-item-info">
                    <span class="order-item-name">${formatItemName(item)}</span>
                    <span class="order-item-meta">${formatItemMeta(item)}</span>
                </div>
                <span class="order-item-price">${formatPrice(item.line_total_cents || calculateItemPrice(item))}</span>
            </div>
        `).join('');
        
        elements.orderTotal.textContent = formatPrice(currentOrder.grand_total_cents);
    }
    
    function formatItemName(item) {
        return MrestoFinal.name(item,currentLang);
    }
    
    function formatItemMeta(item) {
        return MrestoFinal.meta(item,currentLang);
    }
    
    function calculateItemPrice(item) {
        return 0; // fallback
    }
    
    function formatPrice(cents) {
        return getCurrencyFormatter(currentLang).format(cents/100);
    }
    
    function showError(message) {
        elements.statusTimeline.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="15" y1="9" x2="9" y2="15"></line>
                    <line x1="9" y1="9" x2="15" y2="15"></line>
                </svg>
                <p>${message}</p>
                <a href="index.html" class="btn btn-primary" style="margin-top: var(--space-4);" data-i18n="track.back_home">Retour à l'accueil</a>
            </div>
        `;
        
        // Also show error in queue info
        elements.queueNumber.textContent = '-';
        elements.ordersAhead.textContent = '0';
        elements.estimatedTime.textContent = '-';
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
    
    // Share functions
    window.shareTelegram = function(orderId) {
        if (!orderId) return;
        
        fetch(`/api/orders/draft_message?order_id=${encodeURIComponent(orderId)}&lang=${currentLang}`)
            .then(r => r.json())
            .then(data => {
                if (data.success) {
                    const url = `https://t.me/share/url?url=${encodeURIComponent('')}&text=${encodeURIComponent(data.message)}`;
                    window.open(url, '_blank');
                }
            })
            .catch(console.error);
    };
    
    window.shareWhatsApp = function(orderId) {
        if (!orderId) return;
        
        fetch(`/api/orders/draft_message?order_id=${encodeURIComponent(orderId)}&lang=${currentLang}`)
            .then(r => r.json())
            .then(data => {
                if (data.success) {
                    const url = `https://wa.me/?text=${encodeURIComponent(data.message)}`;
                    window.open(url, '_blank');
                }
            })
            .catch(console.error);
    };
    
    // Cleanup on page unload
    window.addEventListener('beforeunload', stopPolling);
})();
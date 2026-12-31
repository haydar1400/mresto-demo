/**
 * M'RESTO Kitchen Dashboard
 * Handles order management for kitchen staff
 */

(function() {
    'use strict';
    
    // State
    let orders = [];
    let currentLang = 'fr';
    let autoRefresh = true;
    let refreshInterval = null;
    let selectedOrderId = null;
    
    // Status configuration
    const STATUS_CONFIG = {
        awaiting_payment: { 
            labelKey: 'kitchen.status.awaiting_payment', 
            column: null, // Pending counter payments are not kitchen orders
            actions: [] 
        },
        payment_confirmed: { 
            labelKey: 'kitchen.status.payment_confirmed', 
            column: 'awaiting_preparation',
            actions: ['start_preparation', 'view'] 
        },
        awaiting_preparation: { 
            labelKey: 'kitchen.status.awaiting_preparation', 
            column: 'awaiting_preparation',
            actions: ['start_preparation', 'view'] 
        },
        in_preparation: { 
            labelKey: 'kitchen.status.in_preparation', 
            column: 'in_preparation',
            actions: ['mark_ready', 'view', 'adjust_time'] 
        },
        ready: { 
            labelKey: 'kitchen.status.ready', 
            column: 'ready',
            actions: ['mark_collected', 'view'] 
        },
        collected: { 
            labelKey: 'kitchen.status.collected', 
            column: 'ready',
            actions: ['view'] 
        },
        cancelled: { 
            labelKey: 'kitchen.status.cancelled', 
            column: null,
            actions: ['view'] 
        },
    };
    
    const COLUMN_ORDER = ['awaiting_preparation', 'in_preparation', 'ready'];
    
    // DOM Elements
    const elements = {
        activeOrdersCount: null,
        waitingOrdersCount: null,
        readyOrdersCount: null,
        columns: {},
        columnCounts: {},
        orderLists: {},
        refreshBtn: null,
        autoRefreshCheckbox: null,
        modal: null,
        modalOrderNumber: null,
        modalStatus: null,
        modalTime: null,
        modalPayment: null,
        modalCustomer: null,
        modalPhone: null,
        modalChannel: null,
        modalInstructionsWrapper: null,
        modalInstructions: null,
        modalItems: null,
        modalTotal: null,
        modalActions: null,
        adjustWaitTime: null,
        modalClose: null,
    };
    
    // Initialize
    document.addEventListener('DOMContentLoaded', async function() {
        cacheElements();
        await initI18n();
        setupEventListeners();
        await loadOrders();
        startAutoRefresh();
    });
    
    function cacheElements() {
        elements.activeOrdersCount = document.getElementById('activeOrdersCount');
        elements.waitingOrdersCount = document.getElementById('waitingOrdersCount');
        elements.readyOrdersCount = document.getElementById('readyOrdersCount');
        elements.refreshBtn = document.getElementById('refreshBtn');
        elements.autoRefreshCheckbox = document.getElementById('autoRefresh');
        
        // Column elements
        COLUMN_ORDER.forEach(col => {
            elements.columns[col] = document.querySelector(`.kitchen-column[data-status="${col}"]`);
            elements.columnCounts[col] = document.getElementById({awaiting_preparation:'countAwaitingPrep',in_preparation:'countInPrep',ready:'countReady'}[col]);
            elements.orderLists[col] = document.getElementById({awaiting_preparation:'listAwaitingPrep',in_preparation:'listInPrep',ready:'listReady'}[col]);
        });
        
        // Modal elements
        elements.modal = document.getElementById('orderDetailModal');
        elements.modalOrderNumber = document.getElementById('modalOrderNumber');
        elements.modalStatus = document.getElementById('modalStatus');
        elements.modalTime = document.getElementById('modalTime');
        elements.modalPayment = document.getElementById('modalPayment');
        elements.modalCustomer = document.getElementById('modalCustomer');
        elements.modalPhone = document.getElementById('modalPhone');
        elements.modalChannel = document.getElementById('modalChannel');
        elements.modalInstructionsWrapper = document.getElementById('modalInstructionsWrapper');
        elements.modalInstructions = document.getElementById('modalInstructions');
        elements.modalItems = document.getElementById('modalItems');
        elements.modalTotal = document.getElementById('modalTotal');
        elements.modalActions = document.getElementById('modalActions');
        elements.adjustWaitTime = document.getElementById('adjustWaitTime');
        elements.modalClose = elements.modal.querySelector('.modal-close');
    }
    
    async function initI18n() {
        if (window.MrestoI18n) {
            currentLang = window.MrestoI18n.getCurrentLang();
            window.MrestoI18n.translatePage();
        }
    }
    
    function setupEventListeners() {
        // Refresh button
        elements.refreshBtn.addEventListener('click', loadOrders);
        
        // Auto-refresh toggle
        elements.autoRefreshCheckbox.addEventListener('change', (e) => {
            autoRefresh = e.target.checked;
            if (autoRefresh) {
                startAutoRefresh();
            } else {
                stopAutoRefresh();
            }
        });
        
        // Modal close
        elements.modalClose.addEventListener('click', closeModal);
        elements.modal.addEventListener('click', (e) => {
            if (e.target === elements.modal) closeModal();
        });
        
        // Keyboard
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !elements.modal.classList.contains('hidden')) {
                closeModal();
            }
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
                renderAll();
            });
        });
    }
    
    function startAutoRefresh() {
        stopAutoRefresh();
        refreshInterval = setInterval(loadOrders, 10000); // Every 10 seconds
    }
    
    function stopAutoRefresh() {
        if (refreshInterval) {
            clearInterval(refreshInterval);
            refreshInterval = null;
        }
    }
    
    async function loadOrders() {
        try {
            const response = await MrestoFinal.staffFetch('/api/orders/kitchen');
            const data = await response.json();
            
            if (data.success) {
                orders = data.orders;
                renderAll();
            } else {
                orders=[]; renderAll(); MrestoFinal.showStaffLogin(loadOrders);
            }
        } catch (error) {
            console.error('Error loading orders:', error);
        }
    }
    
    function renderAll() {
        MrestoFinal.renderPending(orders,currentLang,loadOrders);
        renderColumnStats();
        renderColumns();
        updateHeaderStats();
    }
    
    function updateHeaderStats() {
        const stats = {
            awaiting_preparation: 0,
            in_preparation: 0,
            ready: 0,
        };
        
        orders.forEach(order => {
            const config = STATUS_CONFIG[order.status];
            if (config && config.column && stats.hasOwnProperty(config.column)) {
                stats[config.column]++;
            }
        });
        
        elements.activeOrdersCount.textContent = orders.filter(o=>o.payment_status==='success').length;
        elements.waitingOrdersCount.textContent = stats.awaiting_preparation;
        elements.readyOrdersCount.textContent = stats.ready;
    }
    
    function renderColumnStats() {
        const stats = { awaiting_preparation: 0, in_preparation: 0, ready: 0 };
        
        orders.forEach(order => {
            const config = STATUS_CONFIG[order.status];
            if (config && config.column && stats.hasOwnProperty(config.column)) {
                stats[config.column]++;
            }
        });
        
        COLUMN_ORDER.forEach(col => {
            if (elements.columnCounts[col]) {
                elements.columnCounts[col].textContent = stats[col];
            }
        });
    }
    
    function renderColumns() {
        COLUMN_ORDER.forEach(col => {
            const columnOrders = orders.filter(order => {
                const config = STATUS_CONFIG[order.status];
                return config && config.column === col;
            });
            
            // Sort by paid_at (oldest first)
            columnOrders.sort((a, b) => {
                const timeA = new Date(a.paid_at || a.created_at).getTime();
                const timeB = new Date(b.paid_at || b.created_at).getTime();
                return timeA - timeB;
            });
            
            renderOrderList(col, columnOrders);
        });
    }
    
    function renderOrderList(column, columnOrders) {
        const list = elements.orderLists[column];
        if (!list) return;
        
        if (columnOrders.length === 0) {
            list.innerHTML = `
                <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="9" y1="9" x2="15" y2="15"></line>
                        <line x1="15" y1="9" x2="9" y2="15"></line>
                    </svg>
                    <p data-i18n="kitchen.empty">Aucune commande</p>
                </div>
            `;
            if (window.MrestoI18n) window.MrestoI18n.translatePage();
            return;
        }
        
        list.innerHTML = columnOrders.map(order => `
            <div class="order-card" data-status="${order.status}" data-order-id="${order.id}" onclick="openOrderModal('${order.id}')">
                <div class="order-card-header">
                    <span class="order-card-number">#${order.order_number}</span>
                    <span class="order-card-time">${formatTime(order.paid_at || order.created_at)}</span>
                </div>
                <span class="order-card-channel ${order.channel}">${getChannelLabel(order.channel)}</span>
                <div class="order-card-items">
                    ${order.items.map(item => `
                        <div class="order-card-item">
                            <span class="order-card-item-name">${formatItemName(item)}</span>
                            <span class="order-card-item-qty">x${item.portions || 1}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="order-card-total">
                    <span class="order-card-total-label" data-i18n="kitchen.detail.total">Total</span>
                    <span class="order-card-total-amount">${formatPrice(order.grand_total_cents)}</span>
                </div>
            </div>
        `).join('');
    }
    
    function getChannelLabel(channel) {
        const labels = {
            telegram: '📱 Telegram',
            whatsapp: '💬 WhatsApp',
            web: '🌐 Web',
        };
        return labels[channel] || channel;
    }
    
    function formatTime(isoString) {
        if (!isoString) return '-';
        try {
            const date = new Date(isoString);
            return date.toLocaleTimeString(currentLang === 'ar' ? 'ar-SA' : currentLang, {
                hour: '2-digit',
                minute: '2-digit',
            });
        } catch {
            return '-';
        }
    }
    
    function formatDateTime(isoString) {
        if (!isoString) return '-';
        try {
            const date = new Date(isoString);
            return date.toLocaleString(currentLang === 'ar' ? 'ar-SA' : currentLang, {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
        } catch {
            return '-';
        }
    }
    
    function formatItemName(item) {
        return MrestoFinal.name(item,currentLang);
    }

    function formatItemMeta(item) {
        return MrestoFinal.meta(item,currentLang);
    }
    
    function formatPrice(cents) {
        return getCurrencyFormatter(currentLang).format(cents/100);
    }
    
    // Modal functions
    window.openOrderModal = function(orderId) {
        const order = orders.find(o => o.id === orderId);
        if (!order) return;
        
        selectedOrderId = orderId;
        
        elements.modalOrderNumber.textContent = order.order_number;
        
        // Status
        const statusConfig = STATUS_CONFIG[order.status];
        const statusLabel = getTranslation(statusConfig?.labelKey || order.status) || order.status;
        elements.modalStatus.textContent = statusLabel;
        elements.modalStatus.className = 'detail-status ' + order.status;
        
        // Time
        elements.modalTime.textContent = formatDateTime(order.paid_at || order.created_at);
        
        // Payment info
        const paymentMethodLabels = {
            on_site: getTranslation('kitchen.payment.on_site') || 'Sur place',
            online: getTranslation('kitchen.payment.online') || 'En ligne',
        };
        const paymentStatusLabels = {
            success: getTranslation('kitchen.payment.success') || 'Réussi',
            pending: getTranslation('kitchen.payment.pending') || 'En attente',
            declined: getTranslation('kitchen.payment.declined') || 'Refusé',
            cancelled: getTranslation('kitchen.payment.cancelled') || 'Annulé',
        };
        
        elements.modalPayment.innerHTML = `
            <span class="payment-method ${order.payment_method || ''}">${paymentMethodLabels[order.payment_method] || order.payment_method || '-'}</span>
            <span class="payment-status ${order.payment_status || ''}">${paymentStatusLabels[order.payment_status] || order.payment_status || '-'}</span>
        `;
        
        // Customer
        elements.modalCustomer.textContent = order.customer_name || getTranslation('kitchen.customer.anonymous') || 'Client';
        elements.modalPhone.textContent = order.customer_phone ? `📞 ${order.customer_phone}` : '';
        elements.modalChannel.innerHTML = `<span class="order-card-channel ${order.channel}">${getChannelLabel(order.channel)}</span>`;
        
        // Instructions
        if (order.special_instructions) {
            elements.modalInstructionsWrapper.style.display = 'block';
            elements.modalInstructions.textContent = order.special_instructions;
        } else {
            elements.modalInstructionsWrapper.style.display = 'none';
        }
        
        // Items
        elements.modalItems.innerHTML = order.items.map(item => `
            <li>
                <span>${formatItemName(item)}</span>
                <span>${formatItemMeta(item)}</span>
            </li>
        `).join('');
        
        // Total
        elements.modalTotal.textContent = formatPrice(order.grand_total_cents);
        
        // Actions
        renderModalActions(order);
        
        // Reset adjust time
        elements.adjustWaitTime.value = '';
        elements.adjustWaitTime.placeholder = String(order.estimated_wait_minutes ?? '');
        
        // Show modal
        elements.modal.classList.remove('hidden');
        elements.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    
    function renderModalActions(order) {
        const config = STATUS_CONFIG[order.status];
        const actions = config?.actions || [];
        
        const actionLabels = {
            start_preparation: getTranslation('kitchen.action.start_preparation') || 'Commencer la préparation',
            mark_ready: getTranslation('kitchen.action.mark_ready') || 'Marquer comme prête',
            mark_collected: getTranslation('kitchen.action.mark_collected') || 'Marquer comme retirée',
            view: getTranslation('kitchen.action.view') || 'Voir détails',
            adjust_time: getTranslation('kitchen.action.adjust_time') || 'Ajuster le temps',
        };
        
        const actionClasses = {
            start_preparation: 'btn btn-primary',
            mark_ready: 'btn btn-success',
            mark_collected: 'btn btn-primary',
            view: 'btn btn-outline',
        };
        
        elements.modalActions.innerHTML = actions.map(action => {
            const nextStatusMap = {
                start_preparation: 'in_preparation',
                mark_ready: 'ready',
                mark_collected: 'collected',
            };
            
            if (action === 'view') {
                return `<button type="button" class="${actionClasses[action]}" disabled>${actionLabels[action]}</button>`;
            }
            
            const nextStatus = nextStatusMap[action];
            return `
                <button type="button" class="${actionClasses[action]}" onclick="updateOrderStatus('${order.id}', '${nextStatus}')">
                    ${actionLabels[action]}
                </button>
            `;
        }).join('');
    }
    
    window.updateOrderStatus = async function(orderId, newStatus) {
        const adjustWait = newStatus==='in_preparation' && elements.adjustWaitTime.value ? parseInt(elements.adjustWaitTime.value) : null;
        
        try {
            const response = await MrestoFinal.staffFetch('/api/orders/update_status', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    order_id: orderId,
                    status: newStatus,
                    staff_adjusted_wait: adjustWait
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                closeModal();
                await loadOrders();
            } else {
                alert(data.error || 'Erreur lors de la mise à jour');
            }
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Erreur de connexion');
        }
    };
    
    function closeModal() {
        elements.modal.classList.remove('active');
        elements.modal.classList.add('hidden');
        document.body.style.overflow = '';
        selectedOrderId = null;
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
    
    // Cleanup
    window.addEventListener('beforeunload', stopAutoRefresh);
})();

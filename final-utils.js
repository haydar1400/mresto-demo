(function(){
    const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const tx = key => window.MrestoI18n.t(key) || key;
    const loc = (names,lang) => names?.[lang] || names?.fr || '';
    function name(item,lang) { return esc(loc(item.name,lang) || item.item_name || item.item_id); }
    function meta(item,lang) {
        const formats={fr:['Solo','Menu'],en:['Solo','Meal'],es:['Solo','Menú'],ar:['فردي','وجبة'],ru:['Отдельно','Меню']};
        return [`×${item.portions || 1}`,formats[lang]?.[item.format==='menu'?1:0],
                ...(item.options_names||[]).map(o=>loc(o,lang))].filter(Boolean).map(esc).join(' · ');
    }
    async function staffFetch(url, options={}) {
        return fetch(url,{...options,headers:{...(options.headers||{}),'X-Demo-Staff':sessionStorage.getItem('mresto_staff')||''}});
    }
    function showStaffLogin(refresh) {
        const gate=document.getElementById('staffGate');
        if(!gate) return;
        gate.hidden=false;
        if(gate.querySelector('form')) return;
        const form=document.createElement('form');
        const label=document.createElement('label');
        label.textContent=tx('staff.code')+' ';
        const input=document.createElement('input');
        input.type='password';input.autocomplete='off';input.required=true;
        label.append(input);
        const button=document.createElement('button');button.className='btn btn-primary';button.textContent=tx('staff.unlock');
        form.append(label,button);
        form.addEventListener('submit',async e=>{
            e.preventDefault();sessionStorage.setItem('mresto_staff',input.value);
            gate.replaceChildren();await refresh();
        });
        gate.append(form);
    }
    function renderPending(orders,lang,refresh) {
        const panel=document.getElementById('pendingCounter'), gate=document.getElementById('staffGate');
        if(!panel) return;
        if(!sessionStorage.getItem('mresto_staff')) {panel.hidden=true;return;}
        if(gate) {gate.hidden=true;gate.replaceChildren();}
        panel.hidden=false;panel.replaceChildren();
        const heading=document.createElement('h2');heading.textContent=tx('staff.pending');panel.append(heading);
        const pending=orders.filter(o=>o.status==='awaiting_payment' && o.payment_method==='on_site');
        if(!pending.length) {const el=document.createElement('p');el.textContent=tx('staff.empty');panel.append(el);return;}
        pending.forEach(o=>{
            const row=document.createElement('div');row.className='pending-order';
            const info=document.createElement('div');
            info.innerHTML=o.items.map(i=>name(i,lang)+' ('+meta(i,lang)+')').join('<br>')+
                '<br><strong>'+esc(getCurrencyFormatter(lang).format(o.grand_total_cents/100))+'</strong>';
            const btn=document.createElement('button');btn.className='btn btn-primary';btn.textContent=tx('staff.confirm');
            btn.onclick=async()=>{btn.disabled=true;try{
                const r=await staffFetch('/api/orders/pay',{method:'POST',headers:{'Content-Type':'application/json'},
                    body:JSON.stringify({payment_id:o.payment_id,method:'on_site',demo_result:'success'})});
                const result=await r.json();if(!result.success) alert(result.error);await refresh();
            }finally{btn.disabled=false;}};
            row.append(info,btn);panel.append(row);
        });
    }
    window.MrestoFinal={name,meta,staffFetch,showStaffLogin,renderPending,esc};
})();

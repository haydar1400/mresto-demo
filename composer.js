(function(){
    const bases=['kebab_classique','kebab_durum','tacos_m','cheeseburger','sandwich_merguez','frites'];
    const t=key=>window.MrestoI18n.t(key);
    const esc=MrestoFinal.esc;
    let lastLang='',lastData='';
    const labels={
        steak:{fr:'Steak grillé',en:'Grilled beef patty',es:'Hamburguesa de ternera',ar:'لحم بقري مشوي',ru:'Говяжья котлета'},
        veggies:{fr:'Crudités',en:'Fresh vegetables',es:'Verduras frescas',ar:'خضروات طازجة',ru:'Свежие овощи'},
        veggie:{fr:'Steak végétarien',en:'Vegetarian patty',es:'Hamburguesa vegetariana',ar:'برغر نباتي',ru:'Овощная котлета'}
    };
    const local=k=>labels[k]?.[currentLang]||getMeatName(k);
    const breadType={pain_rond:'round',baguette:'baguette',galette_durum:'flat',galette_mini:'flat',bun_burger:'burger'};
    const breadTile={round:0,baguette:1,flat:2,burger:3};
    const sauceTile={blanche:0,algerienne:1,samourai:2,harissa:3,andalouse:4,biggy:5,mayonnaise:6,ketchup:7,barbecue:8,moutarde:9,americaine:10,curry:11,fromagere:12};
    const meatTile={kebab:4,poulet:5,merguez:6,steak:7,kofte:7,adana:7,tenders:5,cordon_bleu:5,veggie:8};
    function choices(){
        const container=document.getElementById('composerChoices');
        if(!container||!menuDb||lastLang===currentLang)return;
        lastLang=currentLang;container.replaceChildren();
        const products=menuDb.categories.flatMap(c=>c.items);
        bases.forEach(id=>{
            const item=products.find(i=>i.id===id);if(!item)return;
            const button=document.createElement('button');button.className='composer-choice';
            const pict=document.createElement('div');pict.className='composer-photo';pict.setAttribute('aria-hidden','true');
            pict.innerHTML=renderProductPhoto(id,item.name[currentLang]||item.name.fr);
            const cap=document.createElement('span');cap.textContent=item.name[currentLang]||item.name.fr;
            button.append(pict,cap);button.onclick=()=>openCustomizationModal(id,cap.textContent);container.append(button);
        });
    }
    function preview(){
        const el=document.getElementById('ingredientPreview'), modal=document.getElementById('cartModal');
        if(!el||!modal?.classList.contains('active'))return;
        const data=getCustomizationFormData();
        const id=data.item_id||'';
        const standalone=id==='frites';
        const supported=standalone||/^(kebab|tacos|sandwich|.*burger|maxi_kebab|hamburger)/.test(id);
        el.hidden=!supported;
        if(!supported)return;
        const signature=JSON.stringify(data)+currentLang;
        if(lastData===signature)return;lastData=signature;
        const burger=id.includes('burger')||id==='hamburger',tacos=id.startsWith('tacos');
        const bread=data.bread||(burger?'bun_burger':tacos||id.includes('durum')?'galette_durum':'pain_rond');
        const type=breadType[bread]||'round';
        const layers=[];
        const add=(kind,label,tile)=>layers.push({kind,label,tile});
        const defaultMeat=id==='veggie_burger'?'veggie':id.includes('merguez')?'merguez':id.includes('poulet')?'poulet':id.includes('kofte')?'kofte':burger||id.includes('americain')?'steak':id.includes('kebab')?'kebab':'';
        const baseMeats=data.meats?.length?data.meats:[data.variant||defaultMeat].filter(Boolean);
        const product=menuDb?.categories.flatMap(c=>c.items).find(x=>x.id===id);
        if(/crudités|salade/.test(product?.desc?.fr||'')) add('veggies',local('veggies'),8);
        baseMeats.forEach(m=>add('meat',local(m),meatTile[m]??4));
        const fries=getIncludedFries(id,data.format);
        const filling=fries.find(f=>f.type==='filling'),side=fries.find(f=>f.type==='side');
        if(standalone) add('fries',product.name[currentLang]||product.name.fr);
        if(filling) add('fries',filling.label);
        (data.sauces||[]).forEach(s=>layers.push({kind:'sauce',label:getSauceName(s),sauceTile:sauceTile[s]??15}));
        (data.supplements||[]).forEach(s=>{
            if(s==='extra_fries') add('fries',getSupplementName(s));
            else if(s==='cheese') add('cheese',getSupplementName(s),9);
            else if(s==='egg') add('egg',getSupplementName(s),10);
            else if(s==='extra_meat') add('meat',getSupplementName(s),meatTile[baseMeats[0]]??4);
            else if(s==='fried_onions'||s.includes('onion')) add('onions',getSupplementName(s),11);
            else add('herb',getSupplementName(s));
        });
        const sprite=(tile,kind)=>`<span class="ingredient-sprite sprite-${tile} ${kind}"></span>`;
        const friesImage=()=>'<img class="fries-layer-photo" src="assets/fries.png" alt="">';
        el.innerHTML=`<h3>${esc(t('composer.preview'))}</h3>
          <div class="ingredient-visual realistic-ingredients bread-${type}" aria-hidden="true">
             ${standalone?'':`<div class="visual-row bread-top">${sprite(breadTile[type],'bread-photo')}</div>`}
             ${layers.slice().reverse().map(l=>`<div class="visual-row ${l.kind}">${l.kind==='fries'?friesImage():l.sauceTile!==undefined?`<span class="sauce-ribbon sauce-ribbon-${l.sauceTile}"></span>`:l.tile!==undefined?sprite(l.tile,'food-layer'):'<span class="sauce-shape"></span>'}</div>`).join('')}
             ${standalone?'':`<div class="visual-row bread-bottom"><span class="bread-base bread-base-${type}"></span></div>`}
          </div>${side?`<div class="fries-side-preview">${friesImage()}<span>${esc(side.label)}</span></div>`:''}<div class="ingredient-labels">${standalone?'':`<span>${esc(getBreadName(bread))}</span>`}${layers.map(l=>`<span>${esc(l.label)}</span>`).join('')}</div>`;
    }
    document.addEventListener('DOMContentLoaded',()=>{
        document.addEventListener('change',preview);document.addEventListener('input',preview);
        new MutationObserver(()=>{choices();preview();}).observe(document.getElementById('menuCategories'),{childList:true});
        new MutationObserver(preview).observe(document.getElementById('cartModal'),{attributes:true,attributeFilter:['class']});
        choices();
    });
})();

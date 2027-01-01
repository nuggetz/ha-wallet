customElements.get("wallet-cash-flow-card")?console.warn("ha-wallet: Wallet cards are already defined, most likely by the standalone ha-wallet-card plugin. Remove that plugin and its dashboard resource: the cards now ship with the integration."):Promise.resolve().then(function(){return ds});const t="ha_wallet",e="sensor.wallet_by_budgetbakers_",i="cash_flow",s="spending",a="spending_by_nature",r="last_records",o="credit_utilization",n="standing_orders",c="record_rules",l="categories",d="labels",h="account_",u="balance_",p="budget_",m="add_record",y="update_record",_="delete_record",g="add_transfer",v="manage_budget",f="manage_category",$="manage_account",b="manage_label",w="delete_standing_order",k="delete_record_rule",x="import_history",z={this_year:"period.this_year",this_month:"period.this_month",custom:"period.custom"},C="#F7A81B",A="#4EC3F7",S="#F5433A",I="#8BC34A",E="#5C6BC0",P="#AF52DE",T="#34C759",j="#F5433A",N="#4C8DFF",M="#1f9d4d",B="rgba(52,199,89,.15)",F="#e0362b",R="rgba(245,67,58,.14)",D="#3EC6E0",O="#4C8DFF",U="#1E7A46",L="#3EC6E0",W="#4C8DFF",G="#FF9F0A",H="#FF2E97",q="#C6FF3A",K={housing:C,shopping:A,"food & drinks":S,food:S,"life & entertainment":I,life:I,"communication, pc":E,communication:E,vehicle:P},Z={Blue:"#2F6FED",Charcoal:"#4B5563",CoffeeBrown:"#795548",DarkPurple:"#5B2C86",Green:"#34C759",LightBlue:"#4EC3F7",Lime:"#C6FF3A",Orange:"#F7A81B",PineGreen:"#1E7A46",Pink:"#FF2E97",Purple:"#AF52DE",Red:"#F5433A",Stone:"#8D8D93",Turquoise:"#3EC6E0",Wine:"#8E1E3B",Yellow:"#FFD60A"},V={housing:"mdi:home-variant",shopping:"mdi:shopping","food & drinks":"mdi:silverware-fork-knife",food:"mdi:silverware-fork-knife","life & entertainment":"mdi:party-popper",life:"mdi:party-popper","communication, pc":"mdi:laptop",communication:"mdi:laptop",vehicle:"mdi:car"},Y=["cash","debit_card","credit_card","transfer","voucher","mobile_payment","web_payment"],J=["BUDGET_INTERVAL_WEEK","BUDGET_INTERVAL_MONTH","BUDGET_INTERVAL_YEAR","BUDGET_CUSTOM"],Q=["General","Cash","CurrentAccount","SavingAccount","Insurance"],X={General:"account_type.General",Cash:"account_type.Cash",CurrentAccount:"account_type.CurrentAccount",SavingAccount:"account_type.SavingAccount",Insurance:"account_type.Insurance",CreditCard:"account_type.CreditCard",Overdraft:"account_type.Overdraft"},tt=["none","must","need","want"],et=Object.keys(Z);function it(t,e,i,s){var a,r=arguments.length,o=r<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,i,s);else for(var n=t.length-1;n>=0;n--)(a=t[n])&&(o=(r<3?a(o):r>3?a(e,i,o):a(e,i))||o);return r>3&&o&&Object.defineProperty(e,i,o),o}"function"==typeof SuppressedError&&SuppressedError;const st=globalThis,at=st.ShadowRoot&&(void 0===st.ShadyCSS||st.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,rt=Symbol(),ot=new WeakMap;let nt=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==rt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(at&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=ot.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&ot.set(e,t))}return t}toString(){return this.cssText}};const ct=at?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new nt("string"==typeof t?t:t+"",void 0,rt))(e)})(t):t,{is:lt,defineProperty:dt,getOwnPropertyDescriptor:ht,getOwnPropertyNames:ut,getOwnPropertySymbols:pt,getPrototypeOf:mt}=Object,yt=globalThis,_t=yt.trustedTypes,gt=_t?_t.emptyScript:"",vt=yt.reactiveElementPolyfillSupport,ft=(t,e)=>t,$t={toAttribute(t,e){switch(e){case Boolean:t=t?gt:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},bt=(t,e)=>!lt(t,e),wt={attribute:!0,type:String,converter:$t,reflect:!1,useDefault:!1,hasChanged:bt};Symbol.metadata??=Symbol("metadata"),yt.litPropertyMetadata??=new WeakMap;let kt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=wt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&dt(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:a}=ht(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const r=s?.call(this);a?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??wt}static _$Ei(){if(this.hasOwnProperty(ft("elementProperties")))return;const t=mt(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ft("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ft("properties"))){const t=this.properties,e=[...ut(t),...pt(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(ct(t))}else void 0!==t&&e.push(ct(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(at)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of e){const e=document.createElement("style"),s=st.litNonce;void 0!==s&&e.setAttribute("nonce",s),e.textContent=i.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:$t).toAttribute(e,i.type);this._$Em=t,null==a?this.removeAttribute(s):this.setAttribute(s,a),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:$t;this._$Em=s;const r=a.fromAttribute(e,t.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(t,e,i,s=!1,a){if(void 0!==t){const r=this.constructor;if(!1===s&&(a=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??bt)(a,e)||i.useDefault&&i.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:a},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==a||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};kt.elementStyles=[],kt.shadowRootOptions={mode:"open"},kt[ft("elementProperties")]=new Map,kt[ft("finalized")]=new Map,vt?.({ReactiveElement:kt}),(yt.reactiveElementVersions??=[]).push("2.1.2");const xt=globalThis,zt=t=>t,Ct=xt.trustedTypes,At=Ct?Ct.createPolicy("lit-html",{createHTML:t=>t}):void 0,St="$lit$",It=`lit$${Math.random().toFixed(9).slice(2)}$`,Et="?"+It,Pt=`<${Et}>`,Tt=document,jt=()=>Tt.createComment(""),Nt=t=>null===t||"object"!=typeof t&&"function"!=typeof t,Mt=Array.isArray,Bt="[ \t\n\f\r]",Ft=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Rt=/-->/g,Dt=/>/g,Ot=RegExp(`>|${Bt}(?:([^\\s"'>=/]+)(${Bt}*=${Bt}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),Ut=/'/g,Lt=/"/g,Wt=/^(?:script|style|textarea|title)$/i,Gt=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),Ht=Gt(1),qt=Gt(2),Kt=Symbol.for("lit-noChange"),Zt=Symbol.for("lit-nothing"),Vt=new WeakMap,Yt=Tt.createTreeWalker(Tt,129);function Jt(t,e){if(!Mt(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==At?At.createHTML(e):e}const Qt=(t,e)=>{const i=t.length-1,s=[];let a,r=2===e?"<svg>":3===e?"<math>":"",o=Ft;for(let e=0;e<i;e++){const i=t[e];let n,c,l=-1,d=0;for(;d<i.length&&(o.lastIndex=d,c=o.exec(i),null!==c);)d=o.lastIndex,o===Ft?"!--"===c[1]?o=Rt:void 0!==c[1]?o=Dt:void 0!==c[2]?(Wt.test(c[2])&&(a=RegExp("</"+c[2],"g")),o=Ot):void 0!==c[3]&&(o=Ot):o===Ot?">"===c[0]?(o=a??Ft,l=-1):void 0===c[1]?l=-2:(l=o.lastIndex-c[2].length,n=c[1],o=void 0===c[3]?Ot:'"'===c[3]?Lt:Ut):o===Lt||o===Ut?o=Ot:o===Rt||o===Dt?o=Ft:(o=Ot,a=void 0);const h=o===Ot&&t[e+1].startsWith("/>")?" ":"";r+=o===Ft?i+Pt:l>=0?(s.push(n),i.slice(0,l)+St+i.slice(l)+It+h):i+It+(-2===l?e:h)}return[Jt(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Xt{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let a=0,r=0;const o=t.length-1,n=this.parts,[c,l]=Qt(t,e);if(this.el=Xt.createElement(c,i),Yt.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=Yt.nextNode())&&n.length<o;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(St)){const e=l[r++],i=s.getAttribute(t).split(It),o=/([.?@])?(.*)/.exec(e);n.push({type:1,index:a,name:o[2],strings:i,ctor:"."===o[1]?ae:"?"===o[1]?re:"@"===o[1]?oe:se}),s.removeAttribute(t)}else t.startsWith(It)&&(n.push({type:6,index:a}),s.removeAttribute(t));if(Wt.test(s.tagName)){const t=s.textContent.split(It),e=t.length-1;if(e>0){s.textContent=Ct?Ct.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],jt()),Yt.nextNode(),n.push({type:2,index:++a});s.append(t[e],jt())}}}else if(8===s.nodeType)if(s.data===Et)n.push({type:2,index:a});else{let t=-1;for(;-1!==(t=s.data.indexOf(It,t+1));)n.push({type:7,index:a}),t+=It.length-1}a++}}static createElement(t,e){const i=Tt.createElement("template");return i.innerHTML=t,i}}function te(t,e,i=t,s){if(e===Kt)return e;let a=void 0!==s?i._$Co?.[s]:i._$Cl;const r=Nt(e)?void 0:e._$litDirective$;return a?.constructor!==r&&(a?._$AO?.(!1),void 0===r?a=void 0:(a=new r(t),a._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=a:i._$Cl=a),void 0!==a&&(e=te(t,a._$AS(t,e.values),a,s)),e}class ee{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??Tt).importNode(e,!0);Yt.currentNode=s;let a=Yt.nextNode(),r=0,o=0,n=i[0];for(;void 0!==n;){if(r===n.index){let e;2===n.type?e=new ie(a,a.nextSibling,this,t):1===n.type?e=new n.ctor(a,n.name,n.strings,this,t):6===n.type&&(e=new ne(a,this,t)),this._$AV.push(e),n=i[++o]}r!==n?.index&&(a=Yt.nextNode(),r++)}return Yt.currentNode=Tt,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class ie{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=Zt,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=te(this,t,e),Nt(t)?t===Zt||null==t||""===t?(this._$AH!==Zt&&this._$AR(),this._$AH=Zt):t!==this._$AH&&t!==Kt&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>Mt(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Zt&&Nt(this._$AH)?this._$AA.nextSibling.data=t:this.T(Tt.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Xt.createElement(Jt(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new ee(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=Vt.get(t.strings);return void 0===e&&Vt.set(t.strings,e=new Xt(t)),e}k(t){Mt(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const a of t)s===e.length?e.push(i=new ie(this.O(jt()),this.O(jt()),this,this.options)):i=e[s],i._$AI(a),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=zt(t).nextSibling;zt(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class se{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,a){this.type=1,this._$AH=Zt,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=Zt}_$AI(t,e=this,i,s){const a=this.strings;let r=!1;if(void 0===a)t=te(this,t,e,0),r=!Nt(t)||t!==this._$AH&&t!==Kt,r&&(this._$AH=t);else{const s=t;let o,n;for(t=a[0],o=0;o<a.length-1;o++)n=te(this,s[i+o],e,o),n===Kt&&(n=this._$AH[o]),r||=!Nt(n)||n!==this._$AH[o],n===Zt?t=Zt:t!==Zt&&(t+=(n??"")+a[o+1]),this._$AH[o]=n}r&&!s&&this.j(t)}j(t){t===Zt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class ae extends se{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Zt?void 0:t}}class re extends se{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Zt)}}class oe extends se{constructor(t,e,i,s,a){super(t,e,i,s,a),this.type=5}_$AI(t,e=this){if((t=te(this,t,e,0)??Zt)===Kt)return;const i=this._$AH,s=t===Zt&&i!==Zt||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,a=t!==Zt&&(i===Zt||s);s&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ne{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){te(this,t)}}const ce=xt.litHtmlPolyfillSupport;ce?.(Xt,ie),(xt.litHtmlVersions??=[]).push("3.3.3");const le=globalThis;class de extends kt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let a=s._$litPart$;if(void 0===a){const t=i?.renderBefore??null;s._$litPart$=a=new ie(e.insertBefore(jt(),t),t,void 0,i??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Kt}}de._$litElement$=!0,de.finalized=!0,le.litElementHydrateSupport?.({LitElement:de});const he=le.litElementPolyfillSupport;he?.({LitElement:de}),(le.litElementVersions??=[]).push("4.2.2");const ue=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},pe={attribute:!0,type:String,converter:$t,reflect:!1,hasChanged:bt},me=(t=pe,e,i)=>{const{kind:s,metadata:a}=i;let r=globalThis.litPropertyMetadata.get(a);if(void 0===r&&globalThis.litPropertyMetadata.set(a,r=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const a=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,a,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const a=this[s];e.call(this,i),this.requestUpdate(s,a,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function ye(t){return(e,i)=>"object"==typeof i?me(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function _e(t){return ye({...t,state:!0,attribute:!1})}const ge={"card.invalid_config":"Invalid configuration","card.waiting_for_hass":"Waiting for Home Assistant…","period.this_year":"This year","period.this_month":"This month","period.custom":"Custom period","editor.title":"Title (optional)","editor.entity":"Wallet entity (optional — auto-detected)","editor.period":"Reporting period","state.wallet_unreachable":"Can't reach Wallet API","state.coordinator_failed":"The integration coordinator failed to update.","state.stale":"stale","spending.title":"Spending","spending.empty":"Nothing spent yet","spending.gauge":"gauge","spending.typical":"of {amount} typical","common.vs_previous":"VS Previous Period","state.no_accounts":"No accounts selected in options","list.show_less":"Show less","list.show_more":"Show more ({count})","field.no_category":"No category","field.category":"Category","field.categories":"Categories","field.account":"Account","field.amount":"Amount","field.note":"Note","field.select":"Select…","field.name":"Name","field.currency_code":"Currency code","field.color":"Color","field.archived":"Archived","record_type.expense":"Expense","record_type.income":"Income","record_type.transfer":"Transfer","metric.cash_flow":"Cash flow","cardinality.all":"All","cardinality.must":"Must","cardinality.need":"Need","cardinality.want":"Want","cardinality.none":"None","chart.income_expense":"income expense bars","chart.area":"area chart","chart.comparison":"comparison lines","chart.stacked":"stacked bars","chart.donut":"donut","cash_flow.title":"Cash Flow","cash_flow.empty":"No cash flow this period","cash_flow.sensor_missing":"Cash-flow sensor not found","cash_flow_trend.title":"Cash Flow Trend","balance_trend.title":"Balance Trend","balance_trend.sensor_missing":"No balance sensors — select accounts in options","trend.history_error":"Couldn't load history","trend.history_short":"Not enough history yet","trend.collecting":"Trend building from install date forward.","trend.backfill":"Run {service} to backfill.","period_comparison.title":"Period to Period Comparison","period_comparison.history_short":"Not enough history to compare","period_comparison.current":"Current Period","period_comparison.year_ago":"Same period a year ago","period_comparison.previous":"Previous Period","nature_of_spending.title":"Nature of Spending","nature_of_spending.empty":"No categorised spend","credit_limits.title":"Credit Limits Utilization","credit_limits.empty":"No credit accounts found or missing credit-card limit setting.","credit_limits.utilization":"{percent}% utilized · {amount} available","credit_limits.balance":"Credit Balance","credit_limits.total":"Total Credit Limit","expenses_structure.title":"Expenses Structure","expenses_structure.empty":"No expenses to break down","spending_by_categories.title":"Spending by Categories","spending_by_categories.empty":"No expenses this period","spending_by_categories.more":{one:"+ {count} more category",other:"+ {count} more categories"},"last_records.title":"Last Records","last_records.empty":"No records in this period","last_records.uncategorised":"Uncategorised","accounts.title":"Accounts","accounts.synced":"Synced {relativeTime}","account.read_only":"read-only","account_type.General":"General","account_type.Cash":"Cash","account_type.CurrentAccount":"Current account","account_type.SavingAccount":"Savings","account_type.Insurance":"Insurance","account_type.CreditCard":"Credit card","account_type.Overdraft":"Overdraft","balance_by_currencies.title":"Balance by Currencies","balance_by_currencies.separate":"Per-currency — never merged into one total.","currency.EUR":"Euro","currency.USD":"US Dollar","currency.GBP":"British Pound","currency.CHF":"Swiss Franc","currency.CZK":"Czech Koruna","currency.PLN":"Polish Złoty","currency.JPY":"Japanese Yen","operation.create":"Create","operation.patch":"Patch","operation.delete":"Delete","operation.add":"Add","operation.edit":"Edit","action.working":"Working…","action.service_called":"Service called","action.service_error":"Service error","action.dismiss":"Dismiss","action.deleted":"Deleted","account_action.delete_unavailable":"Delete not exposed in v1 (contract). Cash/manual accounts only.","account_action.type":"Account type","account_action.initial_balance":"Initial balance","account_action.exclude_from_stats":"Exclude from stats","account_action.create":"Create account","account_action.patch":"Patch account","account_action.delete":"Delete account","account_action.saved":"Account saved","color.Blue":"Blue","color.Charcoal":"Charcoal","color.CoffeeBrown":"Coffee brown","color.DarkPurple":"Dark purple","color.Green":"Green","color.LightBlue":"Light blue","color.Lime":"Lime","color.Orange":"Orange","color.PineGreen":"Pine green","color.Pink":"Pink","color.Purple":"Purple","color.Red":"Red","color.Stone":"Stone","color.Turquoise":"Turquoise","color.Wine":"Wine","color.Yellow":"Yellow","labels.title":"Labels","labels.label":"Label","labels.delete_unavailable":"Delete not exposed in v1. Archive instead.","labels.create":"Create label","labels.patch":"Patch label","labels.delete":"Delete label","labels.saved":"Label saved","categories.delete_restriction":"Only custom categories are deletable; built-ins are locked.","categories.parent":"Parent category","categories.custom":"Custom category","categories.cardinality":"Cardinality","categories.delete_warning":"Deleting a custom category can't be undone. Built-in categories reject delete.","categories.create":"Create category","categories.patch":"Patch category","categories.delete":"Delete category","categories.saved":"Category saved","budgets.title":"Budgets","budgets.id":"Budget id","budgets.limit":"Limit","budgets.interval":"Interval","budgets.delete_warning":"Deleting a budget removes its awareness automations' source. This can't be undone.","budgets.create":"Create budget","budgets.patch":"Patch budget","budgets.delete":"Delete budget","budgets.saved":"Budget saved","budget_type.BUDGET_INTERVAL_WEEK":"Weekly","budget_type.BUDGET_INTERVAL_MONTH":"Monthly","budget_type.BUDGET_INTERVAL_YEAR":"Yearly","budget_type.BUDGET_CUSTOM":"Custom","transfer.title":"Transfer","transfer.from":"From","transfer.to":"To","transfer.amount_currency":"Amount {currency}","transfer.pairing":"Pairing","transfer.paired":"Paired","transfer.unpaired":"Two records","transfer.accounts_must_differ":"From and To must differ.","transfer.created":"Transfer created","records.title":"Records","records.kind_currency":"{kind} {currency}","records.id_from_last_records":"Record id (from Last Records)","records.id_placeholder":"record id","records.payment_type":"Payment type","records.label_ids":"Labels (comma-separated ids)","records.label_ids_placeholder":"label id, label id","records.bank_synced":"{account} is bank-synced (read-only).","records.add":"Add record","records.save":"Save changes","records.none_to_delete":"No recent records to delete","records.pick":"Pick a record","records.record":"Record","records.reference_precheck":"Reference pre-check runs before delete.","records.delete_restriction":"Records on bank-synced accounts cannot be deleted.","records.force_delete":"Force (skip reference pre-check)","records.delete":"Delete record","records.added":"Record added","records.updated":"Record updated","records.deleted":"Record deleted","payment_type.cash":"cash","payment_type.debit_card":"debit card","payment_type.credit_card":"credit card","payment_type.transfer":"transfer","payment_type.voucher":"voucher","payment_type.mobile_payment":"mobile payment","payment_type.web_payment":"web payment","automations.title":"Automations","automations.orders":"Standing orders","automations.rules":"Record rules","automations.orders_unavailable":"Standing orders unavailable","automations.no_orders":"No standing orders","automations.order":"Standing order","automations.rules_unavailable":"Record rules unavailable","automations.no_rules":"No record rules","automations.rule":"Rule","import_history.title":"Import History","import_history.coming":"Coming in 0.1.x.","import_history.unavailable":"The {service} service isn't available in this version of the integration yet. Once released it will seed long-term statistics from a Wallet CSV export so Balance / Cash Flow / Period-to-Period trends work from day one.","import_history.csv_path":"Path to a Wallet CSV export on the HA host","import_history.file_path":"File path","import_history.help":"Validated & idempotent — safe to re-run; existing stats aren't skewed. Seeds LTS so trends work from day one.","import_history.started":"Import started","import_history.importing":"Importing…","import_history.import":"Import history","quick_add.title":"Quick Add","quick_add.interactive":"INTERACTIVE","quick_add.adding":"Adding…","quick_add.bank_synced":"{account} is bank-synced (read-only). Pick a cash/manual account.","quick_add.kind_currency":"{kind} · {currency}","quick_add.manual_only":"Bank-synced accounts can't receive manual records.","quick_add.success":"{amount} logged to {account} via {service}.","quick_add.error":"Couldn't add record","quick_add.add_another":"Add another","quick_add.try_again":"Try again"},ve={"card.invalid_config":"Nieprawidłowa konfiguracja","card.waiting_for_hass":"Oczekiwanie na Home Assistant…","period.this_year":"Bieżący rok","period.this_month":"Bieżący miesiąc","period.custom":"Okres niestandardowy","editor.title":"Tytuł (opcjonalnie)","editor.entity":"Encja Wallet (opcjonalnie, wykrywana automatycznie)","editor.period":"Okres raportowania","state.wallet_unreachable":"Nie można połączyć się z API Wallet","state.coordinator_failed":"Koordynator integracji nie mógł zaktualizować danych.","state.stale":"nieaktualne","spending.title":"Wydatki","spending.empty":"Brak wydatków","spending.gauge":"Wskaźnik wydatków","spending.typical":"Typowe wydatki: {amount}","common.vs_previous":"W porównaniu z poprzednim okresem","state.no_accounts":"Nie wybrano kont w opcjach integracji","list.show_less":"Pokaż mniej","list.show_more":"Pokaż więcej ({count})","field.no_category":"Brak kategorii","field.category":"Kategoria","field.categories":"Kategorie","field.account":"Konto","field.amount":"Kwota","field.note":"Notatka","field.select":"Wybierz…","field.name":"Nazwa","field.currency_code":"Kod waluty","field.color":"Kolor","field.archived":"Zarchiwizowane","record_type.expense":"Wydatek","record_type.income":"Przychód","record_type.transfer":"Przelew","metric.cash_flow":"Przepływy pieniężne","cardinality.all":"Wszystkie","cardinality.must":"Muszę","cardinality.need":"Potrzebuję","cardinality.want":"Chcę","cardinality.none":"Brak","chart.income_expense":"Wykres słupkowy przychodów i wydatków","chart.area":"Wykres obszarowy","chart.comparison":"Wykres liniowy porównania okresów","chart.stacked":"Wykres słupkowy skumulowany","chart.donut":"Wykres pierścieniowy","cash_flow.title":"Przepływy pieniężne","cash_flow.empty":"Brak przepływów pieniężnych w tym okresie","cash_flow.sensor_missing":"Nie znaleziono czujnika przepływów pieniężnych","cash_flow_trend.title":"Trend przepływów pieniężnych","balance_trend.title":"Trend salda","balance_trend.sensor_missing":"Brak czujników salda. Wybierz konta w opcjach integracji.","trend.history_error":"Nie udało się wczytać historii","trend.history_short":"Za mało danych historycznych","trend.collecting":"Trend jest wyliczany z danych zbieranych od instalacji.","trend.backfill":"Wywołaj {service}, aby uzupełnić wcześniejsze dane.","period_comparison.title":"Porównanie okresów","period_comparison.history_short":"Za mało danych historycznych do porównania","period_comparison.current":"Bieżący okres","period_comparison.year_ago":"Ten sam okres rok temu","period_comparison.previous":"Poprzedni okres","nature_of_spending.title":"Charakter wydatków","nature_of_spending.empty":"Brak wydatków przypisanych do kategorii","credit_limits.title":"Wykorzystanie limitów kredytowych","credit_limits.empty":"Brak kont kredytowych lub nie ustawiono limitu karty kredytowej.","credit_limits.utilization":"Wykorzystano {percent}% · Dostępne środki: {amount}","credit_limits.balance":"Saldo zadłużenia","credit_limits.total":"Łączny limit kredytowy","expenses_structure.title":"Struktura wydatków","expenses_structure.empty":"Brak wydatków do zestawienia","spending_by_categories.title":"Wydatki według kategorii","spending_by_categories.empty":"Brak wydatków w tym okresie","spending_by_categories.more":{one:"+ {count} kategoria",few:"+ {count} kategorie",many:"+ {count} kategorii",other:"+ {count} kategorii"},"last_records.title":"Ostatnie transakcje","last_records.empty":"Brak transakcji w tym okresie","last_records.uncategorised":"Bez kategorii","accounts.title":"Konta","accounts.synced":"Zsynchronizowano {relativeTime}","account.read_only":"tylko do odczytu","account_type.General":"Ogólne","account_type.Cash":"Gotówkowe","account_type.CurrentAccount":"Bieżące","account_type.SavingAccount":"Oszczędnościowe","account_type.Insurance":"Ubezpieczeniowe","account_type.CreditCard":"Karta kredytowa","account_type.Overdraft":"Debetowe","balance_by_currencies.title":"Salda według walut","balance_by_currencies.separate":"Saldo jest podawane osobno dla każdej waluty.","currency.EUR":"Euro","currency.USD":"Dolar amerykański","currency.GBP":"Funt brytyjski","currency.CHF":"Frank szwajcarski","currency.CZK":"Korona czeska","currency.PLN":"Złoty polski","currency.JPY":"Jen japoński","operation.create":"Utwórz","operation.patch":"Edytuj","operation.delete":"Usuń","operation.add":"Dodaj","operation.edit":"Edytuj","action.working":"Przetwarzanie…","action.service_called":"Wywołano usługę","action.service_error":"Błąd usługi","action.dismiss":"Zamknij","action.deleted":"Usunięto","account_action.delete_unavailable":"W tej wersji nie można usuwać kont. Operacje są dostępne tylko dla kont gotówkowych lub prowadzonych ręcznie.","account_action.type":"Typ konta","account_action.initial_balance":"Saldo początkowe","account_action.exclude_from_stats":"Pomiń w statystykach","account_action.create":"Utwórz konto","account_action.patch":"Zapisz zmiany konta","account_action.delete":"Usuń konto","account_action.saved":"Zapisano konto","color.Blue":"Niebieski","color.Charcoal":"Grafitowy","color.CoffeeBrown":"Kawowy brąz","color.DarkPurple":"Ciemnofioletowy","color.Green":"Zielony","color.LightBlue":"Jasnoniebieski","color.Lime":"Limonkowy","color.Orange":"Pomarańczowy","color.PineGreen":"Sosnowa zieleń","color.Pink":"Różowy","color.Purple":"Fioletowy","color.Red":"Czerwony","color.Stone":"Kamiennoszary","color.Turquoise":"Turkusowy","color.Wine":"Bordowy","color.Yellow":"Żółty","labels.title":"Etykiety","labels.label":"Etykieta","labels.delete_unavailable":"W tej wersji nie można usuwać etykiet. Można je zarchiwizować.","labels.create":"Utwórz etykietę","labels.patch":"Zapisz zmiany etykiety","labels.delete":"Usuń etykietę","labels.saved":"Zapisano etykietę","categories.delete_restriction":"Można usuwać tylko własne kategorie. Kategorie systemowe są zablokowane.","categories.parent":"Kategoria nadrzędna","categories.custom":"Kategoria własna","categories.cardinality":"Rodzaj wydatków","categories.delete_warning":"Usunięcia własnej kategorii nie można cofnąć. Kategorii systemowych nie można usuwać.","categories.create":"Utwórz kategorię","categories.patch":"Zapisz zmiany kategorii","categories.delete":"Usuń kategorię","categories.saved":"Zapisano kategorię","budgets.title":"Budżety","budgets.id":"Identyfikator budżetu","budgets.limit":"Limit","budgets.interval":"Okres budżetu","budgets.delete_warning":"Usunięcie budżetu usuwa źródło danych dla powiązanych automatyzacji. Tej operacji nie można cofnąć.","budgets.create":"Utwórz budżet","budgets.patch":"Zapisz zmiany budżetu","budgets.delete":"Usuń budżet","budgets.saved":"Zapisano budżet","budget_type.BUDGET_INTERVAL_WEEK":"Tygodniowy","budget_type.BUDGET_INTERVAL_MONTH":"Miesięczny","budget_type.BUDGET_INTERVAL_YEAR":"Roczny","budget_type.BUDGET_CUSTOM":"Niestandardowy","transfer.title":"Przelew","transfer.from":"Z konta","transfer.to":"Na konto","transfer.amount_currency":"Kwota ({currency})","transfer.pairing":"Sposób zapisu","transfer.paired":"Powiązane transakcje","transfer.unpaired":"Dwie oddzielne transakcje","transfer.accounts_must_differ":"Wybierz dwa różne konta.","transfer.created":"Utworzono przelew","records.title":"Transakcje","records.kind_currency":"{kind} ({currency})","records.id_from_last_records":"Identyfikator transakcji z karty Ostatnie transakcje","records.id_placeholder":"identyfikator transakcji","records.payment_type":"Sposób płatności","records.label_ids":"Etykiety (identyfikatory oddzielone przecinkami)","records.label_ids_placeholder":"identyfikator etykiety, identyfikator etykiety","records.bank_synced":"Konto {account} jest synchronizowane z bankiem i jest dostępne tylko do odczytu.","records.add":"Dodaj transakcję","records.save":"Zapisz zmiany","records.none_to_delete":"Brak ostatnich transakcji do usunięcia","records.pick":"Wybierz transakcję","records.record":"Transakcja","records.reference_precheck":"Przed usunięciem system sprawdza powiązania transakcji.","records.delete_restriction":"Nie można usuwać transakcji z kont synchronizowanych z bankiem.","records.force_delete":"Wymuś usunięcie (pomiń sprawdzanie powiązań)","records.delete":"Usuń transakcję","records.added":"Dodano transakcję","records.updated":"Zaktualizowano transakcję","records.deleted":"Usunięto transakcję","payment_type.cash":"gotówka","payment_type.debit_card":"karta debetowa","payment_type.credit_card":"karta kredytowa","payment_type.transfer":"przelew","payment_type.voucher":"bon","payment_type.mobile_payment":"płatność mobilna","payment_type.web_payment":"płatność internetowa","automations.title":"Automatyzacje","automations.orders":"Zlecenia stałe","automations.rules":"Reguły transakcji","automations.orders_unavailable":"Zlecenia stałe są niedostępne","automations.no_orders":"Brak zleceń stałych","automations.order":"Zlecenie stałe","automations.rules_unavailable":"Reguły transakcji są niedostępne","automations.no_rules":"Brak reguł transakcji","automations.rule":"Reguła","import_history.title":"Import historii","import_history.coming":"Funkcja planowana w wersji 0.1.x.","import_history.unavailable":"Usługa {service} jest niedostępna w tej wersji integracji. Po udostępnieniu uzupełni statystyki długoterminowe z pliku CSV z Wallet, dzięki czemu trendy salda, przepływów pieniężnych i porównania okresów będą dostępne od razu.","import_history.csv_path":"Ścieżka na serwerze Home Assistant do pliku CSV wyeksportowanego z Wallet","import_history.file_path":"Ścieżka pliku","import_history.help":"Import sprawdza dane i można go powtórzyć bez zmiany istniejących statystyk. Uzupełnia statystyki długoterminowe, dzięki czemu trendy są dostępne od razu.","import_history.started":"Rozpoczęto import","import_history.importing":"Importowanie…","import_history.import":"Importuj historię","quick_add.title":"Szybkie dodawanie","quick_add.interactive":"TRYB INTERAKTYWNY","quick_add.adding":"Dodawanie…","quick_add.bank_synced":"Konto {account} jest synchronizowane z bankiem i jest dostępne tylko do odczytu. Wybierz konto gotówkowe lub obsługiwane ręcznie.","quick_add.kind_currency":"{kind} · {currency}","quick_add.manual_only":"Nie można dodawać transakcji ręcznie do kont synchronizowanych z bankiem.","quick_add.success":"Zapisano {amount} na koncie {account} przy użyciu {service}.","quick_add.error":"Nie udało się dodać transakcji","quick_add.add_another":"Dodaj kolejną","quick_add.try_again":"Spróbuj ponownie"},fe={en:new Intl.PluralRules("en"),pl:new Intl.PluralRules("pl")};function $e(t,e,i){if("string"==typeof t||void 0===t)return t;return t[void 0===i?"other":fe[e].select(i)]}function be(t,e,i={}){const s=function(t){return"pl"===(t?.locale?.language?.trim()||t?.language?.trim()||"en").toLowerCase().split(/[-_]/,1)[0]?"pl":"en"}(t),a="number"==typeof i.count?i.count:void 0,r=ge[e];return(("pl"===s?$e(ve[e],s,a):void 0)??$e(r,"en",a)??("string"==typeof r?r:r.other)).replace(/\{(\w+)\}/g,(t,e)=>Object.prototype.hasOwnProperty.call(i,e)?String(i[e]):t)}const we=new Set(["wallet-cash-flow-card","wallet-cash-flow-trend-card","wallet-spending-card","wallet-nature-of-spending-card","wallet-spending-by-categories-card","wallet-credit-limits-card","wallet-balance-trend-card","wallet-expenses-structure-card","wallet-last-records-card","wallet-period-comparison-card"]),ke=new Set(["wallet-cash-flow-card","wallet-cash-flow-trend-card","wallet-spending-card","wallet-nature-of-spending-card","wallet-spending-by-categories-card","wallet-credit-limits-card","wallet-balance-trend-card","wallet-expenses-structure-card","wallet-period-comparison-card"]),xe={title:"editor.title",entity:"editor.entity",period:"editor.period"};let ze=class extends de{setConfig(t){this._config=t}schema(e,i){const s=[{name:"title",selector:{text:{}}}];return we.has(e)&&s.push({name:"entity",selector:{entity:{integration:t,domain:"sensor"}}}),ke.has(e)&&s.push({name:"period",selector:{select:{mode:"dropdown",options:Object.entries(z).map(([t,e])=>({value:t,label:be(i,e)}))}}}),s}render(){if(!this.hass||!this._config)return Ht``;const t=this._config.type?.replace(/^custom:/,"")??"",e=this.hass,i={...this._config};return delete i.type,Ht`
      <ha-form
        .hass=${this.hass}
        .data=${i}
        .schema=${this.schema(t,e)}
        .computeLabel=${t=>{const i=xe[t.name];return"string"==typeof i?be(e,i):t.name}}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){if(t.stopPropagation(),!this._config)return;const e=t.detail.value??{},i={type:this._config.type};for(const[t,s]of Object.entries(e))""!==s&&null!=s&&(i[t]=s);this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}};it([ye({attribute:!1})],ze.prototype,"hass",void 0),it([_e()],ze.prototype,"_config",void 0),ze=it([ue("ha-wallet-card-editor")],ze);const Ce=((t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new nt(i,t,rt)})`
  :host {
    /* surfaces & text — HA vars */
    --w-surface: var(--ha-card-background, var(--card-background-color, #fff));
    --w-page-bg: var(--primary-background-color, #f4f5f7);
    --w-text: var(--primary-text-color, #14181f);
    --w-muted: var(--secondary-text-color, #6b7280);
    --w-line: var(--divider-color, rgba(0, 0, 0, 0.12));
    --w-chip: var(--secondary-background-color, rgba(0, 0, 0, 0.05));
    --w-track: var(--divider-color, rgba(0, 0, 0, 0.1));
    --w-radius: var(--ha-card-border-radius, 18px);
    --w-shadow: var(
      --ha-card-box-shadow,
      0 2px 8px rgba(0, 0, 0, 0.08)
    );

    /* brand & semantic — constant */
    --w-c-housing: #f7a81b;
    --w-c-shopping: #4ec3f7;
    --w-c-food: #f5433a;
    --w-c-life: #8bc34a;
    --w-c-comm: #5c6bc0;
    --w-c-vehicle: #af52de;
    --w-income: #34c759;
    --w-expense: #f5433a;
    --w-transfer: #4c8dff;
    --w-up: #1f9d4d;
    --w-up-bg: rgba(52, 199, 89, 0.15);
    --w-down: #e0362b;
    --w-down-bg: rgba(245, 67, 58, 0.14);
    --w-brand-amber: #ff7a1a;
    --w-brand-acid: #c6ff3a;

    display: block;
  }

  ha-card {
    background: var(--w-surface);
    border: 1px solid var(--w-line);
    border-radius: var(--w-radius);
    box-shadow: var(--w-shadow);
    padding: 20px 22px;
    color: var(--w-text);
    box-sizing: border-box;
    overflow: hidden;
  }

  .card-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 14px;
  }

  .title {
    font-weight: 800;
    font-size: 20px;
    letter-spacing: -0.01em;
    line-height: 1.1;
    margin: 0;
    color: var(--w-text);
  }

  .svc-caption {
    font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, monospace);
    font-size: 11px;
    color: var(--w-muted);
    opacity: 0.9;
    white-space: nowrap;
  }

  .caption,
  .label {
    font-weight: 600;
    font-size: 12px;
    color: var(--w-muted);
  }

  .caption-up {
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .big-value {
    font-weight: 800;
    font-size: 26px;
    letter-spacing: -0.02em;
    line-height: 1.05;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .between {
    justify-content: space-between;
  }

  .col {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .stack {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .income {
    color: var(--w-income);
  }
  .expense {
    color: var(--w-expense);
  }
  .transfer {
    color: var(--w-transfer);
  }

  /* VS-previous chip */
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-weight: 700;
    font-size: 13px;
    padding: 3px 9px;
    border-radius: 999px;
    white-space: nowrap;
  }
  .chip .arrow {
    font-size: 12px;
    line-height: 1;
  }

  /* progress bars */
  .bar-track {
    position: relative;
    width: 100%;
    height: 12px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--w-track) 55%, transparent);
    overflow: hidden;
  }
  .bar-fill {
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: 999px;
    transition: width 0.3s ease;
  }

  /* segmented control (§2) */
  .segmented {
    display: inline-flex;
    background: var(--w-chip);
    border-radius: 11px;
    padding: 3px;
    gap: 2px;
  }
  .segmented button {
    appearance: none;
    border: 0;
    background: transparent;
    color: var(--w-muted);
    font: inherit;
    font-weight: 600;
    font-size: 13px;
    padding: 7px 14px;
    border-radius: 9px;
    cursor: pointer;
    min-height: 34px;
  }
  .segmented button.active {
    background: var(--w-surface);
    color: var(--w-text);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.14);
  }
  .segmented button[disabled] {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* chips / pills */
  .pill-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 12px;
    min-height: 40px;
    border-radius: 12px;
    border: 1.5px solid var(--w-line);
    background: var(--w-chip);
    color: var(--w-text);
    font-weight: 600;
    font-size: 13px;
    cursor: pointer;
  }

  /* inputs */
  .field {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .field label {
    font-size: 12px;
    font-weight: 600;
    color: var(--w-muted);
  }
  .field input,
  .field select,
  .field textarea {
    font: inherit;
    padding: 9px 11px;
    border-radius: 10px;
    border: 1px solid var(--w-line);
    background: var(--w-chip);
    color: var(--w-text);
    box-sizing: border-box;
    min-height: 40px;
  }

  /* primary buttons (color set inline per operation) */
  .btn {
    appearance: none;
    border: 0;
    border-radius: 12px;
    padding: 12px 16px;
    font: inherit;
    font-weight: 700;
    font-size: 15px;
    color: #fff;
    cursor: pointer;
    min-height: 48px;
    width: 100%;
  }
  .btn[disabled] {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* capped lists (Show more) */
  .scroll-list {
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .more-btn {
    appearance: none;
    border: 0;
    background: none;
    font: inherit;
    font-size: 13px;
    font-weight: 700;
    color: var(--primary-color, var(--w-text));
    padding: 10px 0 2px;
    cursor: pointer;
    width: 100%;
  }
  .field select.grow,
  select.grow {
    flex: 1 1 auto;
    min-width: 0;
  }

  /* list rows */
  .list-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 0;
  }
  .list-row + .list-row {
    border-top: 1px solid var(--w-line);
  }
  .avatar {
    flex: 0 0 auto;
    width: 38px;
    height: 38px;
    border-radius: 11px;
    display: grid;
    place-items: center;
  }
  .avatar.round {
    border-radius: 999px;
  }
  .grow {
    flex: 1 1 auto;
    min-width: 0;
  }
  .ellipsis {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .subline {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: var(--w-muted);
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 999px;
    flex: 0 0 auto;
  }

  /* --- state: empty --- */
  .state-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    text-align: center;
    color: var(--w-muted);
    padding: 26px 12px;
  }
  .state-empty ha-icon {
    --mdc-icon-size: 34px;
    opacity: 0.6;
  }
  .dashed {
    border: 1.5px dashed var(--w-line);
    border-radius: 12px;
    padding: 16px;
    color: var(--w-muted);
    font-size: 13px;
    text-align: center;
  }

  /* --- state: error --- */
  .stale-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: var(--w-down);
    background: var(--w-down-bg);
    padding: 2px 7px;
    border-radius: 999px;
  }
  .state-error {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    text-align: center;
    color: var(--w-muted);
    padding: 22px 12px;
  }
  .state-error ha-icon {
    --mdc-icon-size: 32px;
    color: var(--w-down);
  }

  /* --- state: loading (skeleton) --- */
  @keyframes shimmer {
    0% {
      background-position: -360px 0;
    }
    100% {
      background-position: 360px 0;
    }
  }
  .sk {
    border-radius: 8px;
    background: linear-gradient(
      90deg,
      color-mix(in srgb, var(--w-track) 60%, transparent) 25%,
      var(--w-chip) 37%,
      color-mix(in srgb, var(--w-track) 60%, transparent) 63%
    );
    background-size: 720px 100%;
    animation: shimmer 1.3s infinite linear;
  }
  .sk-line {
    height: 12px;
  }
  .sk-title {
    height: 22px;
    width: 45%;
  }
  .sk-value {
    height: 28px;
    width: 40%;
  }
  .sk-bar {
    height: 12px;
    width: 100%;
  }
  .sk-block {
    width: 100%;
  }

  /* overlays (quick-add / action feedback) */
  .overlay {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    text-align: center;
    padding: 24px;
    background: color-mix(in srgb, var(--w-surface) 92%, transparent);
    backdrop-filter: blur(2px);
    border-radius: var(--w-radius);
    z-index: 5;
  }
  .overlay ha-icon {
    --mdc-icon-size: 44px;
  }
  .overlay.ok ha-icon {
    color: var(--w-income);
  }
  .overlay.err ha-icon {
    color: var(--w-expense);
  }
  .relative {
    position: relative;
  }

  svg {
    display: block;
    width: 100%;
    height: auto;
  }
  .muted {
    color: var(--w-muted);
  }
  .footnote {
    font-size: 11px;
    color: var(--w-muted);
    margin-top: 10px;
  }
`;class Ae extends de{constructor(){super(...arguments),this.seenGood=!1}setConfig(t){if(!t)throw new Error(this.localize("card.invalid_config"));this._config={...t}}getCardSize(){return 3}static getConfigElement(){return document.createElement("ha-wallet-card-editor")}static getStubConfig(){return{}}updated(t){super.updated(t),t.has("hass")&&this.hass&&this.trackGood()&&(this.seenGood=!0)}trackGood(){return!1}cardTitle(t){return this._config?.title??t}localize(t,e){return be(this.hass,t,e)}periodLabel(t){const e=this._config?.period??t??"this_year",i=z[e];return this.localize("string"==typeof i?i:z.this_year)}head(t){return Ht`
      <div class="card-head">
        <h2 class="title">${this.cardTitle(this.defaultTitle())}</h2>
        ${t?Ht`<div>${t}</div>`:""}
      </div>
    `}wrap(t){return Ht`<ha-card>${t}</ha-card>`}render(){return this._config?this.hass?this.renderContent():this.wrap(Ht`
        ${this.head()}<div class="dashed">${this.localize("card.waiting_for_hass")}</div>
      `):Ht``}}Ae.styles=Ce,it([ye({attribute:!1})],Ae.prototype,"hass",void 0),it([_e()],Ae.prototype,"_config",void 0);const Se=e.replace(/^sensor\./,"");function Ie(t){const e=t.indexOf(Se);return e<0?null:t.slice(e+Se.length)}function Ee(e){const i=new Set,s=new Set;if(e.devices)for(const t of Object.values(e.devices)){[t.name_by_user,t.name].filter(Boolean).some(t=>t.includes("Wallet by BudgetBakers"))&&s.add(t.id)}if(e.entities)for(const a of Object.values(e.entities))(a.platform===t||a.device_id&&s.has(a.device_id))&&e.states[a.entity_id]&&i.add(a.entity_id);if(!i.size)for(const[t,s]of Object.entries(e.states))t.startsWith("sensor.")&&(t.includes(Se)||"Data provided by the Wallet by BudgetBakers REST API"===s.attributes?.attribution)&&i.add(t);return[...i]}function Pe(t,i,s,a){if(s&&t.states[s])return t.states[s];const r=t.states[e+i];if(r)return r;const o=Ee(t);for(const e of o)if(Ie(e)===i&&t.states[e])return t.states[e];const n=`_${i}`;for(const e of o)if(e.endsWith(n)&&t.states[e])return t.states[e];if(a?.length)for(const e of Ee(t)){const i=t.states[e];if(i&&a.every(t=>t in i.attributes))return i}}const Te={[h]:"account_id",[u]:"account_ids",[p]:"budget_id"};function je(t,e){const i=Te[e],s=[];for(const a of Ee(t)){const r=t.states[a];if(!r)continue;const o=Ie(a),n=null!==o&&o.startsWith(e),c=null===o&&void 0!==i&&i in r.attributes;(n||c)&&s.push(r)}return s}const Ne=(t,e)=>Pe(t,i,e),Me=(t,e)=>Pe(t,s,e),Be=(t,e)=>Pe(t,a,e,["must","need","want"]),Fe=(t,e)=>Pe(t,r,e),Re=(t,e)=>Pe(t,o,e),De=(t,e)=>Pe(t,n,e),Oe=(t,e)=>Pe(t,c,e),Ue=(t,e)=>Pe(t,l,e),Le=(t,e)=>Pe(t,d,e),We=t=>je(t,h),Ge=t=>je(t,u);function He(e,i){return Boolean(e.services?.[t]?.[i])}const qe=new Set(["unavailable","unknown","none","",null]);function Ke(t){return!t||qe.has(t.state)}const Ze={EUR:"€",USD:"$",GBP:"£",CHF:"CHF ",JPY:"¥",CZK:"Kč",PLN:"zł"};function Ve(t,e,i,s={}){if(null==e||Number.isNaN(e))return"—";const a=s.decimals??2,r=Math.abs(e),o=t?.locale?.language||t?.language||"en";let n;if(i)try{n=new Intl.NumberFormat(o,{style:"currency",currency:i,minimumFractionDigits:a,maximumFractionDigits:a}).format(r)}catch{n=((c=i)?Ze[c]??`${c} `:"")+Ye(r,o,a)}else n=Ye(r,o,a);var c;if(s.signed){return`${e<0?"−":"+"}${n}`}return e<0?`−${n}`:n}function Ye(t,e,i){try{return new Intl.NumberFormat(e,{minimumFractionDigits:i,maximumFractionDigits:i}).format(t)}catch{return t.toFixed(i)}}function Je(t,e){if(!e)return"";const i=new Date(e);if(Number.isNaN(i.getTime()))return String(e);const s=t?.locale?.language||t?.language||"en";try{return new Intl.DateTimeFormat(s,{day:"2-digit",month:"2-digit",year:"numeric"}).format(i)}catch{return i.toISOString().slice(0,10)}}function Qe(t,e){if(!e)return"";const i=new Date(e);if(Number.isNaN(i.getTime()))return"";const s=t?.locale?.language||t?.language||"en",a=i.getTime()-Date.now(),r=Math.abs(a),o=function(t){try{return new Intl.RelativeTimeFormat(t,{numeric:"auto"})}catch{return null}}(s),n=[[31536e6,"year"],[2592e6,"month"],[864e5,"day"],[36e5,"hour"],[6e4,"minute"],[1e3,"second"]];for(const[t,e]of n)if(r>=t||"second"===e){const i=Math.round(a/t);return o?o.format(i,e):`${Math.abs(i)} ${e}s ago`}return""}function Xe(t){if(null==t||""===t)return null;const e="number"==typeof t?t:Number(t);return Number.isFinite(e)?e:null}const ti=[C,A,S,I,E,P,D,G,H];function ei(t,e){const i=(t??"").trim().toLowerCase();if(e&&i){const t=e.find(t=>(t.name??"").toLowerCase()===i),s=ii(t?.color);if(s)return s}if(i in K)return K[i];const s=i.split(/[:>\-–—]/)[0].trim();return s in K?K[s]:ti[function(t){let e=0;for(let i=0;i<t.length;i++)e=(e<<5)-e+t.charCodeAt(i),e|=0;return Math.abs(e)}(i)%ti.length]}function ii(t){return t?t.startsWith("#")?t:t in Z?Z[t]:null:null}function si(t,e){const i=t.replace("#","");if(6!==i.length)return t;return`rgba(${parseInt(i.slice(0,2),16)},${parseInt(i.slice(2,4),16)},${parseInt(i.slice(4,6),16)},${e})`}function ai(t,e,i){const[s,a]=be(t,e).split("{service}");return Ht`${s}<code>${i}</code>${a}`}function ri(t,e){const i=100*Math.max(0,Math.min(1,t));return Ht`
    <div class="bar-track">
      <div class="bar-fill" style="width:${i}%;background:${e}"></div>
    </div>
  `}function oi(t,e=!0){if(null==t||Number.isNaN(t))return"";const{color:i,bg:s,arrow:a}=function(t,e=!0){const i=t>=0,s=e?i:!i;return{color:s?M:F,bg:s?B:R,arrow:i?"↑":"↓"}}(t,e);return Ht`
    <span class="chip" style="color:${i};background:${s}">
      <span class="arrow">${a}</span>${function(t){if(null==t||Number.isNaN(t))return"";const e=Math.round(t);return`${e<0?"−":e>0?"+":""}${Math.abs(e)}%`}(t)}
    </span>
  `}function ni(t){const e=(t??"").trim().toLowerCase();if(e in V)return V[e];const i=e.split(/[:>\-–—]/)[0].trim();return V[i]??"mdi:tag"}function ci(t,e,i,s,a,r,o=58){const n=e.length>i,c=n&&!s?e.slice(0,i):e;return Ht`
    <div
      class=${n&&s?"scroll-list":""}
      style=${n&&s?`max-height:${i*o}px`:""}
    >
      ${c.map(r)}
    </div>
    ${n?Ht`<button class="more-btn" @click=${a}>
          ${s?be(t,"list.show_less"):be(t,"list.show_more",{count:e.length-i})}
        </button>`:""}
  `}function li(t,e){const i=t.parent_id?e.get(t.parent_id):void 0;return i?.name?`${i.name} › ${t.name}`:t.name}function di(t,e,i,s){const a=new Map(e.map(t=>[t.id,t])),r=e.filter(t=>t.name).map(t=>({id:t.id,label:li(t,a)})).sort((t,e)=>t.label.localeCompare(e.label)),o=i?a.get(i):void 0,n=o?ei(o.name,e):"var(--w-muted)";return Ht`
    <div class="row" style="gap:10px;align-items:center">
      <div class="avatar round" style="background:${o?si(n,.16):"var(--w-chip)"}">
        <ha-icon
          icon=${o?ni(o.name):"mdi:shape-outline"}
          style="--mdc-icon-size:18px;color:${n}"
        ></ha-icon>
      </div>
      <select
        class="grow"
        .value=${i??""}
        @change=${t=>s(t.target.value||null)}
      >
        <option value="" ?selected=${!i}>${be(t,"field.no_category")}</option>
        ${r.map(t=>Ht`<option value=${t.id} ?selected=${t.id===i}>${t.label}</option>`)}
      </select>
    </div>
  `}function hi(t,e="mdi:inbox-outline"){return Ht`
    <div class="state-empty">
      <ha-icon icon=${e}></ha-icon>
      <div>${t}</div>
    </div>
  `}function ui(t,e=be(t,"state.wallet_unreachable"),i=be(t,"state.coordinator_failed")){return Ht`
    <div class="state-error">
      <ha-icon icon="mdi:cloud-alert"></ha-icon>
      <div><strong>${e}</strong></div>
      <div class="footnote">${i}</div>
    </div>
  `}function pi(t){return Ht`<span class="stale-badge"><ha-icon
      icon="mdi:history"
      style="--mdc-icon-size:13px"
    ></ha-icon>${be(t,"state.stale")}</span>`}function mi(t){return Ht`
    <div class="stack">
      <div class="sk sk-value"></div>
      ${Array.from({length:t},()=>Ht`
          <div class="col">
            <div class="sk sk-line" style="width:30%"></div>
            <div class="sk sk-bar"></div>
          </div>
        `)}
    </div>
  `}function yi(t=180){return Ht`<div class="sk sk-block" style="height:${t}px"></div>`}function _i(t){return Ht`
    <div>
      ${Array.from({length:t},()=>Ht`
          <div class="list-row">
            <div class="sk avatar"></div>
            <div class="grow col">
              <div class="sk sk-line" style="width:55%"></div>
              <div class="sk sk-line" style="width:35%"></div>
            </div>
            <div class="sk sk-line" style="width:60px"></div>
          </div>
        `)}
    </div>
  `}let gi=class extends Ae{defaultTitle(){return this.localize("cash_flow.title")}entity(){return this.hass?Ne(this.hass,this._config.entity):void 0}trackGood(){return!Ke(this.entity())}renderContent(){const t=this.entity();if(Ke(t))return this.wrap(Ht`
        ${this.head()}
        ${this.seenGood?ui(this.hass):mi(2)}
      `);const e=t.attributes,i=e.currency??void 0,s=Xe(t.state),a=Xe(e.income)??0,r=Xe(e.expense)??0,o=Xe(e.vs_previous_pct),n=e.period;if(0===a&&0===r)return this.wrap(Ht`
        ${this.head()}
        ${hi(this.localize("cash_flow.empty"),"mdi:cash-remove")}
      `);const c=Math.max(a,r,1);return this.wrap(Ht`
      ${this.head(this.seenGood&&Ke(t)?pi(this.hass):"")}
      <div class="row between" style="align-items:flex-end">
        <div class="col">
          <span class="caption">${this.periodLabel(n)}</span>
          <span
            class="big-value ${null!==s&&s<0?"expense":"income"}"
            >${Ve(this.hass,s,i,{signed:!0})}</span
          >
        </div>
        <div class="col" style="align-items:flex-end">
          <span class="caption caption-up">${this.localize("common.vs_previous")}</span>
          ${oi(o,!0)}
        </div>
      </div>
      <div class="stack" style="margin-top:16px">
        ${this.barRow(this.localize("record_type.income"),a,c,T,i)}
        ${this.barRow(this.localize("record_type.expense"),r,c,j,i)}
      </div>
    `)}barRow(t,e,i,s,a){return Ht`
      <div class="col">
        <div class="row between">
          <span class="label">${t}</span>
          <span style="font-weight:700;color:${s}"
            >${Ve(this.hass,e,a)}</span
          >
        </div>
        ${ri(e/i,s)}
      </div>
    `}};function vi(t){return"number"==typeof t?t:new Date(t).getTime()}function fi(t){return null!==t.state&&void 0!==t.state?t.state:null!==t.mean&&void 0!==t.mean?t.mean:null!==t.max&&void 0!==t.max?t.max:null}gi=it([ue("wallet-cash-flow-card")],gi);class $i extends Ae{constructor(){super(...arguments),this._stats={},this._loading=!0,this._error=!1,this.statPeriod="month",this._lastIds="",this._fetching=!1}windowStart(){return new Date((new Date).getFullYear(),0,1)}setConfig(t){super.setConfig(t)}updated(t){super.updated(t),t.has("hass")&&this.hass&&this.maybeFetch()}async maybeFetch(){const t=this.statisticIds(),e=t.join("|");if(t.length){if(!this._fetching&&e!==this._lastIds){this._lastIds=e,this._fetching=!0;try{const e=await async function(t,e,i,s=new Date,a="month"){if(!t?.callWS||!e.length)return{};try{const r=await t.callWS({type:"recorder/statistics_during_period",statistic_ids:e,start_time:i.toISOString(),end_time:s.toISOString(),period:a,types:["mean","min","max","sum","state"]}),o={};for(const t of e){const e=r?.[t]??[];o[t]=e.map(t=>({start:vi(t.start),end:vi(t.end),mean:t.mean??null,min:t.min??null,max:t.max??null,sum:t.sum??null,state:t.state??null}))}return o}catch{return{}}}(this.hass,t,this.windowStart(),new Date,this.statPeriod);this._stats=e,this._error=!1,Object.values(e).some(t=>t.length)&&(this.seenGood=!0)}catch{this._error=!0}finally{this._loading=!1,this._fetching=!1}}}else this._loading=!1}partialFraction(){const t=function(t){let e=null;for(const i of Object.values(t))if(i.length){const t=i[0].start;e=null===e?t:Math.min(e,t)}return e}(this._stats);if(null===t)return null;const e=this.windowStart().getTime(),i=Date.now();return t<=e+864e5?null:Math.max(0,Math.min(1,(t-e)/(i-e)))}months(){return function(t){const e=(()=>{try{return new Intl.DateTimeFormat(t,{month:"short"})}catch{return null}})(),i=[];for(let t=0;t<12;t++){const s=new Date(2020,t,1);i.push(e?e.format(s):s.toLocaleString("en",{month:"short"}))}return i}(this.hass?.locale?.language||this.hass?.language||"en")}collectingNote(){if(null===this.partialFraction())return"";const e=this.hass&&He(this.hass,x);return Ht`
      <div class="footnote">
        ${this.localize("trend.collecting")}${e?Ht` ${ai(this.hass,"trend.backfill",`${t}.${x}`)}`:""}
      </div>
    `}}it([_e()],$i.prototype,"_stats",void 0),it([_e()],$i.prototype,"_loading",void 0),it([_e()],$i.prototype,"_error",void 0);const bi="var(--w-line)",wi="color-mix(in srgb, var(--w-line) 60%, transparent)",ki="var(--w-muted)";function xi(t,e){const i=function(t,e,i){return Math.min(i,Math.max(e,t))}(t,0,1),s=120,a=128,r=(t,e,i)=>qt`<path d=${function(t,e,i,s,a){const r=s*Math.PI/180,o=a*Math.PI/180,n=t+i*Math.cos(r),c=e-i*Math.sin(r),l=t+i*Math.cos(o),d=e-i*Math.sin(o),h=Math.abs(a-s)>180?1:0;return`M ${n} ${c} A ${i} ${i} 0 ${h} ${a<s?1:0} ${l} ${d}`}(s,a,96,t,e)} fill="none" stroke=${i}
      stroke-width="18" stroke-linecap="round" />`,o=180-180*i,n=s+90*Math.cos(o*Math.PI/180),c=a-90*Math.sin(o*Math.PI/180);return qt`
    <svg viewBox="0 0 ${240} ${140}" role="img" aria-label=${e}>
      ${r(180,120,"#f5433a")}
      ${r(120,60,"#f7a81b")}
      ${r(60,0,"#34c759")}
      <circle cx=${s} cy=${a} r="7" fill="var(--w-text)" />
      <line x1=${s} y1=${a} x2=${n} y2=${c}
        stroke="var(--w-text)" stroke-width="4" stroke-linecap="round" />
    </svg>
  `}function zi(t,e,i,s,a){return Array.from({length:a+1},(r,o)=>{const n=e+s/a*o;return qt`<line x1=${t} y1=${n} x2=${t+i} y2=${n}
      stroke=${wi} stroke-width="1" stroke-dasharray="3 4" />`})}function Ci(t,e,i,s){return s.length?s.map((a,r)=>{const o=s.length>1?t+r/(s.length-1)*e:t,n=0===r?"start":r===s.length-1?"end":"middle";return qt`<text x=${o} y=${i} font-size="10" fill=${ki}
      text-anchor=${n}>${a}</text>`}):""}function Ai(t){if(!t.length)return"";if(t.length<3)return t.map((t,e)=>`${e?"L":"M"} ${t.x} ${t.y}`).join(" ");let e=`M ${t[0].x} ${t[0].y}`;for(let i=0;i<t.length-1;i++){const s=t[0===i?0:i-1],a=t[i],r=t[i+1],o=t[i+2]??r;e+=` C ${a.x+(r.x-s.x)/6} ${a.y+(r.y-s.y)/6} ${r.x-(o.x-a.x)/6} ${r.y-(o.y-a.y)/6} ${r.x} ${r.y}`}return e}function Si(t){return Ht`
    <div class="row" style="flex-wrap:wrap;gap:14px;justify-content:center;margin-top:10px">
      ${t.map(t=>Ht`<span class="subline"
          ><span class="dot" style="background:${t.color}"></span>${t.label}${t.extra?Ht` <span class="muted">${t.extra}</span>`:""}</span
        >`)}
    </div>
  `}let Ii=class extends $i{defaultTitle(){return this.localize("cash_flow_trend.title")}cashFlowId(){const t=this.hass?Ne(this.hass,this._config.entity):void 0;return t?.entity_id}spendingId(){const t=this.hass?Me(this.hass):void 0;return t?.entity_id}statisticIds(){return[this.cashFlowId(),this.spendingId()].filter(t=>!!t)}renderContent(){if(!this.statisticIds().length)return this.wrap(Ht`
        ${this.head()}
        ${hi(this.localize("cash_flow.sensor_missing"),"mdi:chart-bar")}
      `);if(this._loading&&!Object.keys(this._stats).length)return this.wrap(Ht`${this.head()}${yi(200)}`);if(this._error)return this.wrap(Ht`${this.head()}${ui(this.hass,this.localize("trend.history_error"))}`);const t=this._stats[this.cashFlowId()??""]??[],e=this._stats[this.spendingId()??""]??[],i=Ei(t),s=Ei(e);if(i.length<1)return this.wrap(Ht`
        ${this.head()}
        ${hi(this.localize("trend.history_short"),"mdi:chart-bar")}
        ${this.collectingNote()}
      `);const a=i.map((t,e)=>{const i=Math.abs(s[e]??0),a=t+i;return{income:Math.max(0,a),expense:i,net:t}});return this.wrap(Ht`
      ${this.head()}
      <div style="margin-top:6px">
        ${function(t,e,i,s){const a=Math.max(1,...t.map(t=>Math.max(t.income,t.expense,Math.abs(t.net))))||1,r=t.length?308/t.length:308,o=Math.min(20,.5*r),n=t=>t/a*83,c=t.map((t,e)=>{const s=6+r*e+r/2,a=n(t.income),c=n(t.expense);return qt`
      <rect x=${s-o/2} y=${93-a} width=${o} height=${a}
        rx="3" fill=${i.income} />
      <rect x=${s-o/2} y=${93} width=${o} height=${c}
        rx="3" fill=${i.expense} />`}),l=t.map((t,e)=>({x:6+r*e+r/2,y:93-n(t.net)})),d=Ai(l);return qt`
    <svg viewBox="0 0 ${320} ${200}" role="img" aria-label=${s}>
      <line x1=${6} y1=${93} x2=${314} y2=${93}
        stroke=${bi} stroke-width="1" />
      ${c}
      <path d=${d} fill="none" stroke=${i.net}
        stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
      ${Ci(6,308,192,e)}
    </svg>
  `}(a,this.months(),{income:T,expense:j,net:"var(--w-text)"},this.localize("chart.income_expense"))}
      </div>
      ${Si([{label:this.localize("metric.cash_flow"),color:"var(--w-text)"},{label:this.localize("record_type.expense"),color:j},{label:this.localize("record_type.income"),color:T}])}
      ${this.collectingNote()}
    `)}};function Ei(t){const e=t.map(fi),i=[];let s=0;for(const t of e)null!==t?(i.push(t-s),s=t):i.push(0);return i}Ii=it([ue("wallet-cash-flow-trend-card")],Ii);let Pi=class extends Ae{defaultTitle(){return this.localize("spending.title")}entity(){return this.hass?Me(this.hass,this._config.entity):void 0}trackGood(){return!Ke(this.entity())}renderContent(){const t=this.entity();if(Ke(t))return this.wrap(Ht`
        ${this.head()}
        ${this.seenGood?ui(this.hass):yi(150)}
      `);const e=t.attributes,i=e.currency,s=Xe(t.state),a=Xe(e.vs_previous_pct),r=e.period;if(!s)return this.wrap(Ht`
        ${this.head()}
        ${hi(this.localize("spending.empty"),"mdi:cart-off")}
      `);let o=null;null!==a&&a>-100&&(o=s/(1+a/100));const n=1.25*Math.max(o??0,s)||s||1,c=1-Math.min(1,s/n);return this.wrap(Ht`
      ${this.head(Ke(t)&&this.seenGood?pi(this.hass):"")}
      <div class="row between">
        <span class="caption">${this.periodLabel(r)}</span>
        <div class="col" style="align-items:flex-end">
          <span class="caption caption-up">${this.localize("common.vs_previous")}</span>
          ${oi(a,!1)}
        </div>
      </div>
      <div style="max-width:260px;margin:6px auto 0">${xi(c,this.localize("spending.gauge"))}</div>
      <div class="col" style="align-items:center;margin-top:-8px">
        <span class="big-value expense"
          >${Ve(this.hass,-Math.abs(s),i,{signed:!0})}</span
        >
        ${null!==o?Ht`<span class="caption">${this.localize("spending.typical",{amount:Ve(this.hass,o,i)})}</span>`:""}
      </div>
    `)}};Pi=it([ue("wallet-spending-card")],Pi);const Ti={must:S,need:C,want:I};let ji=class extends Ae{constructor(){super(...arguments),this._filter="all"}defaultTitle(){return this.localize("nature_of_spending.title")}entity(){return this.hass?Be(this.hass,this._config.entity):void 0}trackGood(){return!Ke(this.entity())}renderContent(){const t=this.entity();if(Ke(t))return this.wrap(Ht`
        ${this.head()}
        ${this.seenGood?ui(this.hass):yi(170)}
      `);const e=t.attributes,i=e.currency,s=Math.abs(Xe(e.must)??0),a=Math.abs(Xe(e.need)??0),r=Math.abs(Xe(e.want)??0);if(0===s+a+r)return this.wrap(Ht`
        ${this.head()}
        ${hi(this.localize("nature_of_spending.empty"),"mdi:shape-outline")}
      `);const o=[["must",s],["need",a],["want",r]].filter(([t])=>"all"===this._filter||this._filter===t),n={segments:o.map(([t,e])=>({value:e,color:Ti[t]}))};return this.wrap(Ht`
      ${this.head(Ke(t)&&this.seenGood?pi(this.hass):"")}
      <div class="segmented" style="margin-bottom:14px">
        ${["all","must","need","want"].map(t=>Ht`<button
            class=${this._filter===t?"active":""}
            @click=${()=>this._filter=t}
          >
            ${this.localize(`cardinality.${t}`)}
          </button>`)}
      </div>
      <div style="max-width:120px;margin:0 auto">
        ${function(t,e,i){const s=308,a=t.map(t=>t.segments.reduce((t,e)=>t+e.value,0)),r=Math.max(1,...a),o=t.length?s/t.length:s,n=Math.min(22,.55*o),c=t.map((t,e)=>{const i=6+o*e+o/2;let s=166;return t.segments.map(t=>{const e=t.value/r*156;return s-=e,qt`<rect x=${i-n/2} y=${s} width=${n} height=${e}
        fill=${t.color} />`})});return qt`
    <svg viewBox="0 0 ${320} ${190}" role="img" aria-label=${i}>
      ${zi(6,10,s,156,4)}
      ${c}
      ${Ci(6,s,182,e)}
    </svg>
  `}([n],[this.periodLabel(e.period)],this.localize("chart.stacked"))}
      </div>
      <div class="row between" style="margin-top:8px">
        ${o.map(([t,e])=>Ht`<span class="subline" style="color:var(--w-text)">
            <span class="dot" style="background:${Ti[t]}"></span>
            ${this.localize(`cardinality.${t}`)}
            <span class="muted">${Ve(this.hass,e,i)}</span>
          </span>`)}
      </div>
      ${Si([{label:this.localize("cardinality.must"),color:Ti.must},{label:this.localize("cardinality.need"),color:Ti.need},{label:this.localize("cardinality.want"),color:Ti.want}])}
    `)}};it([_e()],ji.prototype,"_filter",void 0),ji=it([ue("wallet-nature-of-spending-card")],ji);const Ni={EUR:"currency.EUR",USD:"currency.USD",GBP:"currency.GBP",CHF:"currency.CHF",CZK:"currency.CZK",PLN:"currency.PLN",JPY:"currency.JPY"};let Mi=class extends Ae{defaultTitle(){return this.localize("balance_by_currencies.title")}balances(){return this.hass?Ge(this.hass):[]}trackGood(){return this.balances().some(t=>!Ke(t))}renderContent(){const t=this.balances(),e=t.filter(t=>!Ke(t));if(!t.length)return this.wrap(Ht`
        ${this.head()}
        ${this.seenGood?hi(this.localize("state.no_accounts"),"mdi:bank-off"):_i(2)}
      `);if(!e.length)return this.wrap(Ht`${this.head()}${_i(t.length||2)}`);const i=e.map(t=>({currency:t.attributes.currency??t.attributes.unit_of_measurement,value:Math.abs(Xe(t.state)??0),raw:Xe(t.state)??0})).sort((t,e)=>e.value-t.value),s=i[0]?.value||1;return this.wrap(Ht`
      ${this.head()}
      <div class="stack">
        ${i.map(t=>Ht`
            <div class="col">
              <div class="row between">
                <span class="label" style="color:var(--w-text)"
                  >${this.currencyName(t.currency)}</span
                >
                <span class="big-value" style="font-size:20px"
                  >${Ve(this.hass,t.raw,t.currency)}</span
                >
              </div>
              ${ri(t.value/s,D)}
            </div>
          `)}
      </div>
      <div class="footnote">${this.localize("balance_by_currencies.separate")}</div>
    `)}currencyName(t){if(!t)return"—";const e=Ni[t];return"string"==typeof e?this.localize(e):t}};Mi=it([ue("wallet-balance-by-currencies-card")],Mi);let Bi=class extends Ae{defaultTitle(){return this.localize("spending_by_categories.title")}entity(){return this.hass?Me(this.hass,this._config.entity):void 0}categories(){const t=this.hass?Ue(this.hass):void 0;return t?.attributes.categories??[]}trackGood(){return!Ke(this.entity())}renderContent(){const t=this.entity();if(Ke(t))return this.wrap(Ht`
        ${this.head()}
        ${this.seenGood?ui(this.hass):mi(4)}
      `);const e=t.attributes,i=e.currency,s=e.by_category??{},a=Xe(e.vs_previous_pct),r=e.period,o=Object.entries(s).map(([t,e])=>({name:t,value:Math.abs(Xe(e)??0)})).filter(t=>t.value>0).sort((t,e)=>e.value-t.value);if(!o.length)return this.wrap(Ht`
        ${this.head()}
        ${hi(this.localize("spending_by_categories.empty"),"mdi:cart-off")}
      `);const n=o.reduce((t,e)=>t+e.value,0),c=o[0].value||1,l=o.slice(0,5),d=o.length-l.length,h=this.categories();return this.wrap(Ht`
      ${this.head(Ke(t)&&this.seenGood?pi(this.hass):"")}
      <div class="row between" style="align-items:flex-end">
        <div class="col">
          <span class="caption">${this.periodLabel(r)}</span>
          <span class="big-value expense"
            >${Ve(this.hass,-n,i,{signed:!0})}</span
          >
        </div>
        <div class="col" style="align-items:flex-end">
          <span class="caption caption-up">${this.localize("common.vs_previous")}</span>
          ${oi(a,!1)}
        </div>
      </div>
      <div class="stack" style="margin-top:14px">
        ${l.map(t=>{const e=ei(t.name,h);return Ht`
            <div class="col">
              <div class="row between">
                <span class="label" style="color:var(--w-text)">${t.name}</span>
                <span style="font-weight:700"
                  >${Ve(this.hass,t.value,i)}</span
                >
              </div>
              ${ri(t.value/c,e)}
            </div>
          `})}
        ${d>0?Ht`<span class="footnote">${this.localize("spending_by_categories.more",{count:d})}</span>`:""}
      </div>
    `)}};Bi=it([ue("wallet-spending-by-categories-card")],Bi);let Fi=class extends Ae{defaultTitle(){return this.localize("credit_limits.title")}entity(){return this.hass?Re(this.hass,this._config.entity):void 0}trackGood(){return void 0!==this.entity()}renderContent(){const t=this.entity();if(!t)return this.wrap(Ht`
        ${this.head()}
        ${this.seenGood?ui(this.hass):mi(2)}
      `);const e=t.attributes,i=e.currency,s=Xe(e.credit_balance),a=Xe(e.total_credit_limit),r=Xe(e.available);if(Ke(t)||null===s&&null===a)return this.wrap(Ht`
        ${this.head()}
        <span class="caption caption-up">${this.periodLabel()}</span>
        <div class="dashed" style="margin:12px 0">
          ${this.localize("credit_limits.empty")}
        </div>
        ${this.figures(0,0,i)}
      `);const o=Math.abs(s??0),n=Math.abs(a??0),c=n>0?o/n:0;return this.wrap(Ht`
      ${this.head()}
      <span class="caption caption-up">${this.periodLabel()}</span>
      ${this.figures(s??0,a??0,i)}
      <div class="col" style="margin-top:14px;gap:6px">
        ${ri(c,C)}
        <span class="footnote">${this.localize("credit_limits.utilization",{percent:Math.round(100*c),amount:Ve(this.hass,r??n-o,i)})}</span>
      </div>
    `)}figures(t,e,i){return Ht`
      <div class="row" style="gap:32px;margin-top:10px;flex-wrap:wrap">
        <div class="col">
          <span class="caption caption-up">${this.localize("credit_limits.balance")}</span>
          <span class="big-value expense"
            >${Ve(this.hass,-Math.abs(t),i,{signed:!0})}</span
          >
        </div>
        <div class="col">
          <span class="caption caption-up">${this.localize("credit_limits.total")}</span>
          <span class="big-value">${Ve(this.hass,e,i)}</span>
        </div>
      </div>
    `}};Fi=it([ue("wallet-credit-limits-card")],Fi);let Ri=class extends $i{defaultTitle(){return this.localize("balance_trend.title")}target(){if(!this.hass)return;if(this._config.entity&&this.hass.states[this._config.entity])return this.hass.states[this._config.entity];return Ge(this.hass).slice().sort((t,e)=>Math.abs(Number(e.state)||0)-Math.abs(Number(t.state)||0))[0]}statisticIds(){const t=this.target();return t?[t.entity_id]:[]}renderContent(){const t=this.target();if(!t)return this.wrap(Ht`
        ${this.head()}
        ${hi(this.localize("balance_trend.sensor_missing"),"mdi:bank-off")}
      `);if(this._loading&&!Object.keys(this._stats).length)return this.wrap(Ht`${this.head()}${yi(170)}`);if(this._error)return this.wrap(Ht`${this.head()}${ui(this.hass,this.localize("trend.history_error"))}`);const e=(this._stats[t.entity_id]??[]).map(fi).filter(t=>null!==t),i=t.attributes.currency??t.attributes.unit_of_measurement;if(e.length<2)return this.wrap(Ht`
        ${this.head()}
        ${hi(this.localize("trend.history_short"),"mdi:chart-line")}
        ${this.collectingNote()}
      `);const s=e[e.length-1],a=e[0],r=0!==a?(s-a)/Math.abs(a)*100:null,o=this.partialFraction();return this.wrap(Ht`
      ${this.head()}
      <div class="row between" style="align-items:flex-end">
        <div class="col">
          <span class="caption">${this.periodLabel()}</span>
          <span class="big-value">${Ve(this.hass,s,i)}</span>
        </div>
        <div class="col" style="align-items:flex-end">
          <span class="caption caption-up">${this.localize("common.vs_previous")}</span>
          ${oi(r,!0)}
        </div>
      </div>
      <div style="margin-top:10px">
        ${function(t,e,i,s,a={}){const r=312,o=140,n=Math.max(...t,1),c=Math.min(...t,0),l=n-c||1,d=`w-area-${Math.random().toString(36).slice(2,8)}`,h=t.map((e,i)=>({x:4+(t.length>1?i/(t.length-1)*r:0),y:148-(e-c)/l*o})),u=h.map((t,e)=>`${e?"L":"M"} ${t.x} ${t.y}`).join(" "),p=`${u} L ${h[h.length-1]?.x??4} 148 L ${h[0]?.x??4} 148 Z`,m=void 0!==a.partialFrom&&a.partialFrom>0?qt`<line x1=${4+a.partialFrom*r} y1=${8}
          x2=${4+a.partialFrom*r} y2=${148}
          stroke=${bi} stroke-width="1.5" stroke-dasharray="4 4" />`:"";return qt`
    <svg viewBox="0 0 ${320} ${170}" role="img" aria-label=${s}>
      <defs>
        <linearGradient id=${d} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color=${e} stop-opacity="0.28" />
          <stop offset="1" stop-color=${e} stop-opacity="0" />
        </linearGradient>
      </defs>
      ${zi(4,8,r,o,4)}
      <path d=${p} fill=${`url(#${d})`} />
      <path d=${u} fill="none" stroke=${e} stroke-width="2.5"
        stroke-linejoin="round" stroke-linecap="round" />
      ${m}
      ${Ci(4,r,162,i)}
    </svg>
  `}(e,O,this.months(),this.localize("chart.area"),{partialFrom:o??void 0})}
      </div>
      ${this.collectingNote()}
    `)}};var Di;Ri=it([ue("wallet-balance-trend-card")],Ri);let Oi=Di=class extends Ae{constructor(){super(...arguments),this._expanded=!1}defaultTitle(){return this.localize("expenses_structure.title")}entity(){return this.hass?Me(this.hass,this._config.entity):void 0}categories(){const t=this.hass?Ue(this.hass):void 0;return t?.attributes.categories??[]}trackGood(){return!Ke(this.entity())}renderContent(){const t=this.entity();if(Ke(t))return this.wrap(Ht`
        ${this.head()}
        ${this.seenGood?ui(this.hass):yi(180)}
      `);const e=t.attributes,i=e.currency,s=e.by_category??{},a=this.categories(),r=Object.entries(s).map(([t,e])=>({name:t,value:Math.abs(Xe(e)??0)})).filter(t=>t.value>0).sort((t,e)=>e.value-t.value);if(!r.length)return this.wrap(Ht`
        ${this.head()}
        ${hi(this.localize("expenses_structure.empty"),"mdi:chart-donut")}
      `);const o=r.reduce((t,e)=>t+e.value,0),n=r.map(t=>({label:t.name,value:t.value,color:ei(t.name,a)}));return this.wrap(Ht`
      ${this.head(Ke(t)&&this.seenGood?pi(this.hass):"")}
      <div class="row" style="align-items:center;gap:18px;flex-wrap:wrap">
        <div style="flex:0 0 180px;max-width:180px">
          ${function(t,e,i,s){const a=180,r=t.reduce((t,e)=>t+Math.max(0,e.value),0),o=2*Math.PI*66;let n=0;const c=r?t.filter(t=>t.value>0).map(t=>{const e=t.value/r*o,i=qt`<circle cx=${90} cy=${90} r=${66} fill="none"
            stroke=${t.color} stroke-width=${26}
            stroke-dasharray="${e} ${o-e}"
            stroke-dashoffset=${-n}
            transform="rotate(-90 ${90} ${90})" />`;return n+=e,i}):[qt`<circle cx=${90} cy=${90} r=${66} fill="none" stroke=${wi}
          stroke-width=${26} />`];return qt`
    <svg viewBox="0 0 ${a} ${a}" role="img" aria-label=${s}>
      ${c}
      <text x=${90} y=${86} text-anchor="middle"
        font-size="11" fill=${ki}>${e}</text>
      <text x=${90} y=${104} text-anchor="middle"
        font-size="15" font-weight="800" fill="var(--w-text)">${i}</text>
    </svg>
  `}(n,i??"",Ve(this.hass,o,i),this.localize("chart.donut"))}
        </div>
        <div class="grow" style="min-width:150px">
          ${ci(this.hass,n,Di.LEGEND_LIMIT,this._expanded,()=>this._expanded=!this._expanded,t=>{const e=Math.round(t.value/o*100);return Ht`
                <div class="row between" style="padding:4px 0;gap:8px">
                  <span class="subline ellipsis" style="color:var(--w-text)">
                    <span class="dot" style="background:${t.color}"></span>${t.label}
                  </span>
                  <span class="muted" style="font-weight:700">${e}%</span>
                </div>
              `},28)}
        </div>
      </div>
    `)}};Oi.LEGEND_LIMIT=5,it([_e()],Oi.prototype,"_expanded",void 0),Oi=Di=it([ue("wallet-expenses-structure-card")],Oi);let Ui=class extends $i{constructor(){super(...arguments),this._metric="cash_flow"}defaultTitle(){return this.localize("period_comparison.title")}windowStart(){return new Date((new Date).getFullYear()-2,0,1)}cashFlowId(){return(this.hass?Ne(this.hass,this._config.entity):void 0)?.entity_id}spendingId(){return(this.hass?Me(this.hass):void 0)?.entity_id}statisticIds(){return[this.cashFlowId(),this.spendingId()].filter(t=>!!t)}renderContent(){if(!this.statisticIds().length)return this.wrap(Ht`
        ${this.head()}
        ${hi(this.localize("cash_flow.sensor_missing"),"mdi:chart-line")}
      `);if(this._loading&&!Object.keys(this._stats).length)return this.wrap(Ht`${this.head()}${yi(180)}`);if(this._error)return this.wrap(Ht`${this.head()}${ui(this.hass,this.localize("trend.history_error"))}`);const t=this.metricByYear(),e=Object.keys(t).map(Number).sort((t,e)=>e-t),i=e.filter(e=>t[e].some(t=>null!==t));if(i.length<2)return this.wrap(Ht`
        ${this.head()}
        ${hi(this.localize("period_comparison.history_short"),"mdi:chart-timeline-variant")}
        ${this.collectingNote()}
      `);const[s,a,r]=i,o=[{name:this.localize("period_comparison.current"),color:W,values:t[s]}];return void 0!==a&&o.push({name:this.localize("period_comparison.year_ago"),color:G,values:t[a]}),void 0!==r&&o.push({name:this.localize("period_comparison.previous"),color:H,values:t[r]}),this.wrap(Ht`
      ${this.head()}
      <div class="segmented" style="margin-bottom:12px">
        ${[["cash_flow",this.localize("metric.cash_flow")],["expense",this.localize("record_type.expense")],["income",this.localize("record_type.income")]].map(([t,e])=>Ht`<button
            class=${this._metric===t?"active":""}
            @click=${()=>this._metric=t}
          >
            ${e}
          </button>`)}
      </div>
      ${function(t,e,i){const s=148,a=t.flatMap(t=>t.values.filter(t=>null!==t)),r=Math.max(1,...a),o=Math.min(0,...a),n=r-o||1,c=t.map(t=>{const e=t.values.map((e,i)=>null===e?null:{x:6+308*(t.values.length>1?i/(t.values.length-1):0),y:158-(e-o)/n*s}).filter(t=>null!==t);return qt`<path d=${Ai(e)} fill="none" stroke=${t.color}
      stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />`});return qt`
    <svg viewBox="0 0 ${320} ${180}" role="img" aria-label=${i}>
      ${zi(6,10,308,s,4)}
      <line x1=${6} y1=${158-(0-o)/n*s}
        x2=${314} y2=${158-(0-o)/n*s}
        stroke=${bi} stroke-width="1" />
      ${c}
      ${Ci(6,308,174,e)}
    </svg>
  `}(o,this.months(),this.localize("chart.comparison"))}
      ${Si(o.map(t=>({label:t.name,color:t.color})))}
      ${this.collectingNote()}
    `)}metricByYear(){const t=this._stats[this.cashFlowId()??""]??[],e=this._stats[this.spendingId()??""]??[],i=Wi(t),s=Wi(e),a=new Set([...Object.keys(i).map(Number),...Object.keys(s).map(Number)]),r={};for(const t of a){const e=i[t]??Li(),a=s[t]??Li();r[t]=e.map((t,e)=>{const i=a[e];return"cash_flow"===this._metric?t:"expense"===this._metric?null===i?null:Math.abs(i):null===t&&null===i?null:(t??0)+Math.abs(i??0)})}return r}};function Li(){return Array.from({length:12},()=>null)}function Wi(t){const e={};for(const i of t){const t=new Date(i.start),s=t.getFullYear(),a=t.getMonth();(e[s]??=Li())[a]=fi(i)}return e}function Gi(t){return We(t).filter(t=>!Ke(t)).map(t=>{const e=t.attributes,i=e.friendly_name,s=i?i.replace(/^.*?Account\s+/i,"").trim()||i:t.entity_id;return{entity_id:t.entity_id,id:String(e.account_id??""),name:s,type:e.account_type,currency:e.currency??e.unit_of_measurement,bankSynced:Boolean(e.bank_synced),balance:qi(t.state)}}).filter(t=>t.id)}function Hi(t){const e=Ue(t);return e?.attributes.categories??[]}function qi(t){const e=Number(t);return Number.isFinite(e)?e:null}var Ki;it([_e()],Ui.prototype,"_metric",void 0),Ui=it([ue("wallet-period-comparison-card")],Ui);let Zi=Ki=class extends Ae{constructor(){super(...arguments),this._expanded=!1}defaultTitle(){return this.localize("last_records.title")}entity(){return this.hass?Fe(this.hass,this._config.entity):void 0}categories(){const t=this.hass?Ue(this.hass):void 0;return t?.attributes.categories??[]}syncedAccountNames(){const t=new Set;if(!this.hass)return t;for(const e of Gi(this.hass))e.bankSynced&&t.add(e.name);return t}trackGood(){return!Ke(this.entity())}renderContent(){const t=this.entity();if(Ke(t))return this.wrap(Ht`
        ${this.head()}
        ${this.seenGood?ui(this.hass):_i(3)}
      `);const e=t.attributes.records??[];if(!e.length)return this.wrap(Ht`
        ${this.head()}
        ${hi(this.localize("last_records.empty"),"mdi:receipt-text-outline")}
      `);const i=this.categories(),s=this.syncedAccountNames();return this.wrap(Ht`
      ${this.head(Ke(t)&&this.seenGood?pi(this.hass):"")}
      ${ci(this.hass,e,Ki.LIMIT,this._expanded,()=>this._expanded=!this._expanded,t=>{const e=ei(t.category,i),a=Xe(t.amount)??0,r=t.bank_synced??(!!t.account&&s.has(t.account));return Ht`
            <div class="list-row">
              <div class="avatar round" style="background:${si(e,.16)}">
                <ha-icon icon=${ni(t.category)} style="color:${e}"></ha-icon>
              </div>
              <div class="grow col" style="gap:2px">
                <span class="ellipsis" style="font-weight:700"
                  >${t.category??this.localize("last_records.uncategorised")}</span
                >
                <span class="subline">
                  <span
                    class="dot"
                    style="background:${r?U:"var(--w-muted)"}"
                  ></span>
                  <span class="ellipsis">${t.account??""}</span>
                  ${t.date?Ht`· ${Je(this.hass,t.date)}`:""}
                </span>
              </div>
              <span
                style="font-weight:800;white-space:nowrap"
                class=${a<0?"expense":"income"}
                >${Ve(this.hass,a,void 0,{signed:!0})}</span
              >
            </div>
          `})}
    `)}};Zi.LIMIT=8,it([_e()],Zi.prototype,"_expanded",void 0),Zi=Ki=it([ue("wallet-last-records-card")],Zi);let Vi=class extends Ae{defaultTitle(){return this.localize("accounts.title")}accounts(){return this.hass?We(this.hass):[]}trackGood(){return this.accounts().some(t=>!Ke(t))}renderContent(){const t=this.accounts(),e=t.filter(t=>!Ke(t));return t.length?e.length?this.wrap(Ht`
      ${this.head()}
      <div>
        ${e.map(t=>this.accountRow(t))}
      </div>
    `):this.wrap(Ht`${this.head()}${_i(t.length)}`):this.wrap(Ht`
        ${this.head()}
        ${this.seenGood?hi(this.localize("state.no_accounts"),"mdi:bank-off"):_i(2)}
      `)}accountRow(t){const e=t.attributes,i=Boolean(e.bank_synced),s=e.currency??e.unit_of_measurement,a=e.account_type??"",r=X[a],o=this.accountName(t),n=i?U:L,c=i?"mdi:bank":"mdi:cash-multiple";return Ht`
      <div class="list-row">
        <div class="avatar" style="background:${si(n,.16)}">
          <ha-icon icon=${c} style="color:${n}"></ha-icon>
        </div>
        <div class="grow col" style="gap:2px">
          <span class="ellipsis" style="font-weight:700">${o}</span>
          <span class="subline">
            ${"string"==typeof r?this.localize(r):a}
            ${i?Ht` · <ha-icon
                    icon="mdi:check-circle"
                    style="--mdc-icon-size:13px;color:${U}"
                  ></ha-icon>
                  ${this.localize("accounts.synced",{relativeTime:Qe(this.hass,e.last_change)})}`:""}
          </span>
        </div>
        <span style="font-weight:800;white-space:nowrap"
          >${Ve(this.hass,Xe(t.state),s)}</span
        >
      </div>
    `}accountName(t){const e=t.attributes.friendly_name;return e?e.replace(/^.*?Account\s+/i,"").trim()||e:t.entity_id}};Vi=it([ue("wallet-accounts-card")],Vi);let Yi=class extends Ae{constructor(){super(...arguments),this._digits="",this._kind="expense",this._categoryId=null,this._accountId=null,this._submitting=!1,this._result=null}defaultTitle(){return this.localize("quick_add.title")}trackGood(){return!!this.hass&&Gi(this.hass).length>0}amount(){const t=parseInt(this._digits||"0",10)/100;return"expense"===this._kind?-t:t}selectedAccount(t){return t.find(t=>t.id===this._accountId)}renderContent(){const t=this.hass?Gi(this.hass):[],e=this.hass?Hi(this.hass):[];if(!t.length&&!this.seenGood)return this.wrap(Ht`${this.head()}${_i(3)}`);const i=this.selectedAccount(t),s=i?.currency??this.hass?.config.currency??void 0,a=!!this._accountId&&!!i&&!i.bankSynced&&""!==this._digits&&0!==this.amount();return this.wrap(Ht`
      <div class="relative">
        ${this._result?this.overlay(this._result):""}
        ${this.head(Ht`<span class="chip" style="background:${q};color:#0B0E14">
          ${this.localize("quick_add.interactive")}
        </span>`)}

        ${this.amountPanel(s)}
        ${this.typeToggle()}
        ${this.categorySection(e)}
        ${this.accountSection(t,i)}
        ${this.keypad()}

        <button
          class="btn"
          style="background:${"expense"===this._kind?j:T};margin-top:14px"
          ?disabled=${!a||this._submitting}
          @click=${()=>this.submit(i)}
        >
          ${this.localize(this._submitting?"quick_add.adding":"records.add")}
        </button>
        ${i?.bankSynced?Ht`<div class="footnote" style="color:${j}">
              ${this.localize("quick_add.bank_synced",{account:i.name})}
            </div>`:""}
      </div>
    `)}amountPanel(t){return Ht`
      <div
        style="background:var(--w-chip);border-radius:14px;padding:16px 18px;margin-bottom:12px"
      >
        <span class="caption caption-up"
          >${this.localize("quick_add.kind_currency",{kind:this.localize(`record_type.${this._kind}`),currency:t??""})}</span
        >
        <div
          class="big-value ${"expense"===this._kind?"expense":"income"}"
          style="font-size:34px;margin-top:4px"
        >
          ${Ve(this.hass,this.amount(),t,{signed:!0})}
        </div>
      </div>
    `}typeToggle(){return Ht`
      <div class="segmented" style="margin-bottom:12px">
        ${["expense","income"].map(t=>Ht`<button
            class=${this._kind===t?"active":""}
            @click=${()=>this._kind=t}
          >
            ${this.localize(`record_type.${t}`)}
          </button>`)}
      </div>
    `}categorySection(t){return t.some(t=>t.name)?Ht`
      <div class="field" style="margin-bottom:12px">
        <label>${this.localize("field.category")}</label>
        ${di(this.hass,t,this._categoryId,t=>this._categoryId=t)}
      </div>
    `:Ht``}accountSection(t,e){return Ht`
      <span class="label">${this.localize("field.account")}</span>
      <div class="stack" style="gap:6px;margin:6px 0 12px">
        ${t.map(t=>{const e=this._accountId===t.id,i=t.bankSynced;return Ht`<button
            class="pill"
            style="width:100%;justify-content:space-between;${e?`border-color:${N}`:""};${i?"opacity:.55":""}"
            @click=${()=>!i&&(this._accountId=t.id)}
          >
            <span class="row" style="gap:8px">
              <ha-icon
                icon=${t.bankSynced?"mdi:bank":"mdi:cash"}
                style="--mdc-icon-size:18px;color:${t.bankSynced?U:L}"
              ></ha-icon>
              ${t.name}
              ${i?Ht`<span class="muted" style="font-size:11px">${this.localize("account.read_only")}</span>`:""}
            </span>
            ${e?Ht`<ha-icon icon="mdi:check" style="--mdc-icon-size:18px"></ha-icon>`:""}
          </button>`})}
        ${e?.bankSynced?Ht`<span class="footnote">${this.localize("quick_add.manual_only")}</span>`:""}
      </div>
    `}keypad(){return Ht`
      <div
        style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px"
      >
        ${["1","2","3","4","5","6","7","8","9",".","0","⌫"].map(t=>Ht`<button
            class="pill"
            style="justify-content:center;min-height:48px;font-size:18px;font-weight:700"
            @click=${()=>this.press(t)}
          >
            ${t}
          </button>`)}
      </div>
    `}press(t){this._result&&(this._result=null),"⌫"!==t?"."!==t&&(this._digits.length>=7||""===this._digits&&"0"===t||(this._digits+=t)):this._digits=this._digits.slice(0,-1)}async submit(e){if(!this.hass||!e||e.bankSynced)return;const i=this.amount();if(!i)return;this._submitting=!0;const s={account_id:e.id,amount:i,payment_type:"cash"};this._categoryId&&(s.category_id=this._categoryId);try{await this.hass.callService(t,m,s),this._result={ok:!0,amount:i,account:e.name,currency:e.currency},this._digits=""}catch(t){this._result={ok:!1,msg:Ji(t)}}finally{this._submitting=!1}}overlay(e){const i=e.ok?this.localize("quick_add.success",{amount:Ve(this.hass,e.amount,e.currency,{signed:!0}),account:e.account,service:`${t}.${m}`}):e.msg;return Ht`
      <div class="overlay ${e.ok?"ok":"err"}">
        <ha-icon icon=${e.ok?"mdi:check-circle":"mdi:alert-circle"}></ha-icon>
        <strong>${this.localize(e.ok?"records.added":"quick_add.error")}</strong>
        <div class="footnote">${i}</div>
        <button
          class="btn"
          style="background:var(--w-transfer);max-width:180px"
          @click=${()=>this._result=null}
        >
          ${this.localize(e.ok?"quick_add.add_another":"quick_add.try_again")}
        </button>
      </div>
    `}getCardSize(){return 8}};function Ji(t){return String(t&&"object"==typeof t&&"message"in t?t.message:t)}it([_e()],Yi.prototype,"_digits",void 0),it([_e()],Yi.prototype,"_kind",void 0),it([_e()],Yi.prototype,"_categoryId",void 0),it([_e()],Yi.prototype,"_accountId",void 0),it([_e()],Yi.prototype,"_submitting",void 0),it([_e()],Yi.prototype,"_result",void 0),Yi=it([ue("wallet-quick-add-card")],Yi);const Qi=[["create","operation.create"],["patch","operation.patch"],["delete","operation.delete"]];function Xi(t){return"create"===t?T:"patch"===t?N:j}class ts extends Ae{constructor(){super(...arguments),this._submitting=!1,this._result=null}serviceCaption(e){return Ht`<span class="svc-caption">${t}.${e}</span>`}segmented(t,e,i,s=[]){return Ht`
      <div class="segmented" style="margin-bottom:14px">
        ${t.map(([t,a])=>Ht`<button
            class=${e===t?"active":""}
            ?disabled=${s.includes(t)}
            @click=${()=>!s.includes(t)&&i(t)}
          >
            ${s.includes(t)?Ht`<ha-icon
                  icon="mdi:lock"
                  style="--mdc-icon-size:13px;vertical-align:-2px"
                ></ha-icon> `:""}${this.localize(a)}
          </button>`)}
      </div>
    `}primaryButton(t,e,i,s=!1){return Ht`
      <button
        class="btn"
        style="background:${e};margin-top:12px"
        ?disabled=${s||this._submitting}
        @click=${i}
      >
        ${this._submitting?this.localize("action.working"):t}
      </button>
    `}async call(e,i,s){if(this.hass){this._submitting=!0;try{await this.hass.callService(t,e,i),this._result={ok:!0,msg:`${t}.${e}`},this.onSuccess?.(this.localize(s))}catch(t){this._result={ok:!1,msg:Ji(t)}}finally{this._submitting=!1}}}overlay(){if(!this._result)return"";const t=this._result;return Ht`
      <div class="overlay ${t.ok?"ok":"err"}">
        <ha-icon icon=${t.ok?"mdi:check-circle":"mdi:alert-circle"}></ha-icon>
        <strong>${this.localize(t.ok?"action.service_called":"action.service_error")}</strong>
        <div class="footnote" style="word-break:break-word">${t.msg}</div>
        <button
          class="btn"
          style="background:var(--w-transfer);max-width:160px"
          @click=${()=>this._result=null}
        >
          ${this.localize("action.dismiss")}
        </button>
      </div>
    `}getCardSize(){return 6}}it([_e()],ts.prototype,"_submitting",void 0),it([_e()],ts.prototype,"_result",void 0);let es=class extends ts{constructor(){super(...arguments),this._mode="add",this._amount="",this._kind="expense",this._accountId=null,this._categoryId=null,this._payment="cash",this._note="",this._labelsRaw="",this._recordId=null,this._force=!1}defaultTitle(){return this.localize("records.title")}trackGood(){return!!this.hass&&Gi(this.hass).length>0}service(){return"add"===this._mode?m:"edit"===this._mode?y:_}renderContent(){const t=this.hass?Gi(this.hass):[],e=this.hass?Hi(this.hass):[];return this.wrap(Ht`
      <div class="relative">
        ${this.overlay()}
        ${this.head(this.serviceCaption(this.service()))}
        ${this.segmented([["add","operation.add"],["edit","operation.edit"],["delete","operation.delete"]],this._mode,t=>this._mode=t)}
        ${"delete"===this._mode?this.deleteForm():this.editForm(t,e)}
      </div>
    `)}editForm(t,e){const i=t.find(t=>t.id===this._accountId),s=this.signedAmount(),a=i?.currency,r=this.localize(`record_type.${this._kind}`),o="edit"===this._mode?!!this._recordId:!!this._accountId&&!!i&&!i.bankSynced&&0!==s;return Ht`
      <div class="stack">
        <div
          style="background:var(--w-chip);border-radius:12px;padding:14px"
        >
          <span class="caption caption-up">${a?this.localize("records.kind_currency",{kind:r,currency:a}):r}</span>
          <div
            class="big-value ${"expense"===this._kind?"expense":"income"}"
            style="font-size:26px"
          >
            ${Ve(this.hass,s,a,{signed:!0})}
          </div>
        </div>

        <div class="segmented">
          ${["expense","income"].map(t=>Ht`<button
              class=${this._kind===t?"active":""}
              @click=${()=>this._kind=t}
            >
              ${this.localize(`record_type.${t}`)}
            </button>`)}
        </div>

        <div class="field">
          <label>${this.localize("field.amount")}</label>
          <input
            type="number"
            step="0.01"
            min="0"
            .value=${this._amount}
            @input=${t=>this._amount=t.target.value}
            placeholder="0.00"
          />
        </div>

        ${"edit"===this._mode?Ht`<div class="field">
              <label>${this.localize("records.id_from_last_records")}</label>
              <input
                .value=${this._recordId??""}
                @input=${t=>this._recordId=t.target.value||null}
                placeholder=${this.localize("records.id_placeholder")}
              />
            </div>`:this.accountPicker(t)}

        <div class="field">
          <label>${this.localize("field.category")}</label>
          ${di(this.hass,e,this._categoryId,t=>this._categoryId=t)}
        </div>

        <div class="field">
          <label>${this.localize("records.payment_type")}</label>
          <select
            .value=${this._payment}
            @change=${t=>this._payment=t.target.value}
          >
            ${Y.map(t=>Ht`<option value=${t}>${this.localize(`payment_type.${t}`)}</option>`)}
          </select>
        </div>

        <div class="field">
          <label>${this.localize("records.label_ids")}</label>
          <input
            .value=${this._labelsRaw}
            @input=${t=>this._labelsRaw=t.target.value}
            placeholder=${this.localize("records.label_ids_placeholder")}
          />
        </div>

        <div class="field">
          <label>${this.localize("field.note")}</label>
          <input
            .value=${this._note}
            @input=${t=>this._note=t.target.value}
          />
        </div>

        ${i?.bankSynced?Ht`<div class="footnote" style="color:${j}">
              ${this.localize("records.bank_synced",{account:i.name})}
            </div>`:""}
        ${this.primaryButton(this.localize("add"===this._mode?"records.add":"records.save"),Xi("add"===this._mode?"create":"patch"),()=>this.submitEdit(i),!o)}
      </div>
    `}accountPicker(t){return Ht`
      <div class="field">
        <label>${this.localize("field.account")}</label>
        <div class="stack" style="gap:6px">
          ${t.map(t=>{const e=this._accountId===t.id;return Ht`<button
              class="pill"
              style="width:100%;justify-content:space-between;${e?`border-color:${N}`:""};${t.bankSynced?"opacity:.55":""}"
              @click=${()=>!t.bankSynced&&(this._accountId=t.id)}
            >
              <span>${t.name}${t.bankSynced?Ht` · ${this.localize("account.read_only")}`:""}</span>
              ${e?Ht`<ha-icon icon="mdi:check" style="--mdc-icon-size:16px"></ha-icon>`:""}
            </button>`})}
        </div>
      </div>
    `}deleteForm(){const t=this.hass?Fe(this.hass):void 0,e=t?.attributes.records??[];if(!e.length)return Ht`<div class="state-empty">
        <ha-icon icon="mdi:receipt-text-outline"></ha-icon>
        <div>${this.localize("records.none_to_delete")}</div>
      </div>`;const i=e.find(t=>t.id===this._recordId);return Ht`
      <div class="stack">
        <div class="field">
          <label>${this.localize("records.pick")}</label>
          <div class="stack" style="gap:6px">
            ${e.map(t=>{const e=this._recordId===t.id,i=Xe(t.amount)??0;return Ht`<button
                class="pill"
                style="width:100%;justify-content:space-between;${e?`border-color:${j}`:""}"
                @click=${()=>this._recordId=e?null:t.id}
              >
                <span class="ellipsis"
                  >${t.category??this.localize("records.record")} · ${t.account??""} ·
                  ${Je(this.hass,t.date)}</span
                >
                <span class=${i<0?"expense":"income"}
                  >${Ve(this.hass,i,void 0,{signed:!0})}</span
                >
              </button>`})}
          </div>
        </div>
        ${i?Ht`<div class="dashed" style="text-align:left">
              <strong>${this.localize("records.reference_precheck")}</strong>
              ${this.localize("records.delete_restriction")}
            </div>`:""}
        <label class="row" style="gap:8px;cursor:pointer">
          <input
            type="checkbox"
            .checked=${this._force}
            @change=${t=>this._force=t.target.checked}
          />
          <span class="label">${this.localize("records.force_delete")}</span>
        </label>
        ${this.primaryButton(this.localize("records.delete"),Xi("delete"),()=>this.submitDelete(),!this._recordId)}
      </div>
    `}signedAmount(){const t=Math.abs(Xe(this._amount)??0);return"expense"===this._kind?-t:t}labelIds(){return this._labelsRaw.split(",").map(t=>t.trim()).filter(Boolean)}submitEdit(t){const e=this.signedAmount();if("add"===this._mode){if(!t||t.bankSynced||!e)return;const i={account_id:t.id,amount:e,payment_type:this._payment};this._categoryId&&(i.category_id=this._categoryId),this._note&&(i.note=this._note),this.labelIds().length&&(i.label_ids=this.labelIds()),this.call(m,i,"records.added")}else{if(!this._recordId)return;const t={record_id:this._recordId};this._amount&&(t.amount=e),this._categoryId&&(t.category_id=this._categoryId),this._note&&(t.note=this._note),this._payment&&(t.payment_type=this._payment),this.labelIds().length&&(t.label_ids=this.labelIds()),this.call(y,t,"records.updated")}}submitDelete(){if(!this._recordId)return;const t={record_id:this._recordId};this._force&&(t.force=!0),this.call(_,t,"records.deleted")}getCardSize(){return 9}};it([_e()],es.prototype,"_mode",void 0),it([_e()],es.prototype,"_amount",void 0),it([_e()],es.prototype,"_kind",void 0),it([_e()],es.prototype,"_accountId",void 0),it([_e()],es.prototype,"_categoryId",void 0),it([_e()],es.prototype,"_payment",void 0),it([_e()],es.prototype,"_note",void 0),it([_e()],es.prototype,"_labelsRaw",void 0),it([_e()],es.prototype,"_recordId",void 0),it([_e()],es.prototype,"_force",void 0),es=it([ue("wallet-records-action-card")],es);let is=class extends ts{constructor(){super(...arguments),this._from=null,this._to=null,this._amount="",this._pairing="new",this._note=""}defaultTitle(){return this.localize("transfer.title")}trackGood(){return!!this.hass&&Gi(this.hass).length>0}renderContent(){const t=this.hass?Gi(this.hass):[];if(!t.length&&!this.seenGood)return this.wrap(Ht`${this.head()}${_i(3)}`);const e=t.find(t=>t.id===this._from),i=Math.abs(Xe(this._amount)??0),s=!!this._from&&!!this._to&&this._from!==this._to&&i>0;return this.wrap(Ht`
      <div class="relative">
        ${this.overlay()}
        ${this.head(this.serviceCaption(g))}

        <div class="row" style="gap:10px;align-items:stretch">
          ${this.tile(this.localize("transfer.from"),t,this._from,t=>this._from=t)}
          <div class="row" style="align-items:center">
            <ha-icon icon="mdi:arrow-right-bold" style="color:${N}"></ha-icon>
          </div>
          ${this.tile(this.localize("transfer.to"),t,this._to,t=>this._to=t)}
        </div>

        <div
          style="background:var(--w-chip);border-radius:12px;padding:14px;margin-top:12px"
        >
          <span class="caption caption-up">${e?.currency?this.localize("transfer.amount_currency",{currency:e.currency}):this.localize("field.amount")}</span>
          <div class="big-value transfer" style="font-size:26px">
            ${Ve(this.hass,i,e?.currency,{signed:!1})}
          </div>
        </div>
        <div class="field" style="margin-top:10px">
          <input
            type="number"
            step="0.01"
            min="0"
            .value=${this._amount}
            @input=${t=>this._amount=t.target.value}
            placeholder="0.00"
          />
        </div>

        <div class="field" style="margin-top:10px">
          <label>${this.localize("transfer.pairing")}</label>
          <div class="segmented">
            ${[["new",this.localize("transfer.paired")],["unpaired",this.localize("transfer.unpaired")]].map(([t,e])=>Ht`<button
                class=${this._pairing===t?"active":""}
                @click=${()=>this._pairing=t}
              >
                ${e}
              </button>`)}
          </div>
        </div>

        <div class="field" style="margin-top:10px">
          <label>${this.localize("field.note")}</label>
          <input
            .value=${this._note}
            @input=${t=>this._note=t.target.value}
          />
        </div>

        ${this._from&&this._from===this._to?Ht`<div class="footnote" style="color:${j}">
              ${this.localize("transfer.accounts_must_differ")}
            </div>`:""}
        ${this.primaryButton(this.localize("transfer.title"),Xi("patch"),()=>this.submit(),!s)}
      </div>
    `)}tile(t,e,i,s){const a=e.find(t=>t.id===i);return Ht`
      <div class="grow field">
        <label>${t}</label>
        <select
          .value=${i??""}
          @change=${t=>s(t.target.value)}
        >
          <option value="" disabled selected=${!i}>${this.localize("field.select")}</option>
          ${e.map(t=>Ht`<option value=${t.id}>${t.name}</option>`)}
        </select>
        ${a?Ht`<span class="footnote"
              >${Ve(this.hass,a.balance,a.currency)}</span
            >`:""}
      </div>
    `}submit(){const t=Math.abs(Xe(this._amount)??0);if(!this._from||!this._to||this._from===this._to||!t)return;const e={from_account_id:this._from,to_account_id:this._to,amount:t,pairing_mode:this._pairing};this._note&&(e.note=this._note),this.call(g,e,"transfer.created")}};it([_e()],is.prototype,"_from",void 0),it([_e()],is.prototype,"_to",void 0),it([_e()],is.prototype,"_amount",void 0),it([_e()],is.prototype,"_pairing",void 0),it([_e()],is.prototype,"_note",void 0),is=it([ue("wallet-transfer-card")],is);let ss=class extends ts{constructor(){super(...arguments),this._op="create",this._budgetId="",this._name="",this._limit="",this._type=J[1],this._currency="",this._categoryIds=[]}defaultTitle(){return this.localize("budgets.title")}renderContent(){const t=this.hass?Hi(this.hass):[],e="create"!==this._op,i="delete"===this._op?!!this._budgetId:!("patch"===this._op&&!this._budgetId||"create"===this._op&&(!this._name||!this._limit));return this.wrap(Ht`
      <div class="relative">
        ${this.overlay()}
        ${this.head(this.serviceCaption(v))}
        ${this.segmented(Qi,this._op,t=>this._op=t)}
        <div class="stack">
          ${e?this.textField(this.localize("budgets.id"),this._budgetId,t=>this._budgetId=t):""}
          ${"delete"!==this._op?Ht`
                ${this.textField(this.localize("field.name"),this._name,t=>this._name=t)}
                ${this.numberField(this.localize("budgets.limit"),this._limit,t=>this._limit=t)}
                <div class="field">
                  <label>${this.localize("budgets.interval")}</label>
                  <select
                    .value=${this._type}
                    @change=${t=>this._type=t.target.value}
                  >
                    ${J.map(t=>Ht`<option value=${t}>${this.localize(`budget_type.${t}`)}</option>`)}
                  </select>
                </div>
                ${this.textField(this.localize("field.currency_code"),this._currency,t=>this._currency=t,"EUR")}
                ${this.categoryChips(t)}
              `:Ht`<div class="dashed" style="text-align:left">
                ${this.localize("budgets.delete_warning")}
              </div>`}
          ${this.primaryButton(this.localize(`budgets.${this._op}`),Xi(this._op),()=>this.submit(),!i)}
        </div>
      </div>
    `)}categoryChips(t){return Ht`
      <div class="field">
        <label>${this.localize("field.categories")}</label>
        <div class="pill-row">
          ${t.slice(0,12).map(e=>{const i=ei(e.name,t),s=this._categoryIds.includes(e.id);return Ht`<button
              class="pill"
              style=${s?`border-color:${i};background:${si(i,.13)}`:""}
              @click=${()=>this._categoryIds=s?this._categoryIds.filter(t=>t!==e.id):[...this._categoryIds,e.id]}
            >
              ${e.name}
            </button>`})}
        </div>
      </div>
    `}textField(t,e,i,s=""){return Ht`<div class="field">
      <label>${t}</label>
      <input
        .value=${e}
        placeholder=${s}
        @input=${t=>i(t.target.value)}
      />
    </div>`}numberField(t,e,i){return Ht`<div class="field">
      <label>${t}</label>
      <input
        type="number"
        step="0.01"
        .value=${e}
        @input=${t=>i(t.target.value)}
      />
    </div>`}submit(){const t={operation:this._op};"create"!==this._op&&(t.budget_id=this._budgetId),"delete"!==this._op&&(this._name&&(t.name=this._name),this._limit&&(t.limit=Number(this._limit)),this._type&&(t.type=this._type),this._currency&&(t.currency_code=this._currency),this._categoryIds.length&&(t.category_ids=this._categoryIds)),this.call(v,t,"budgets.saved")}};it([_e()],ss.prototype,"_op",void 0),it([_e()],ss.prototype,"_budgetId",void 0),it([_e()],ss.prototype,"_name",void 0),it([_e()],ss.prototype,"_limit",void 0),it([_e()],ss.prototype,"_type",void 0),it([_e()],ss.prototype,"_currency",void 0),it([_e()],ss.prototype,"_categoryIds",void 0),ss=it([ue("wallet-budgets-action-card")],ss);let as=class extends ts{constructor(){super(...arguments),this._op="create",this._categoryId="",this._parentId="",this._name="",this._cardinality="none",this._color="Blue"}defaultTitle(){return this.localize("field.categories")}renderContent(){const t=this.hass?Hi(this.hass):[],e=t.filter(t=>t.custom),i=t.filter(t=>!t.parent_id),s="create"===this._op?!!this._name&&!!this._parentId:!!this._categoryId;return this.wrap(Ht`
      <div class="relative">
        ${this.overlay()}
        ${this.head(this.serviceCaption(f))}
        ${this.segmented(Qi,this._op,t=>this._op=t)}
        <div class="footnote" style="margin-bottom:10px">
          ${this.localize("categories.delete_restriction")}
        </div>
        <div class="stack">
          ${"create"===this._op?this.selectField(this.localize("categories.parent"),this._parentId,i.map(t=>[t.id,t.name]),t=>this._parentId=t):this.selectField(this.localize("categories.custom"),this._categoryId,e.map(t=>[t.id,t.name]),t=>this._categoryId=t)}
          ${"delete"!==this._op?Ht`
                <div class="field">
                  <label>${this.localize("field.name")}</label>
                  <input
                    .value=${this._name}
                    @input=${t=>this._name=t.target.value}
                  />
                </div>
                <div class="field">
                  <label>${this.localize("categories.cardinality")}</label>
                  <select
                    .value=${this._cardinality}
                    @change=${t=>this._cardinality=t.target.value}
                  >
                    ${tt.map(t=>Ht`<option value=${t}>${this.localize(`cardinality.${t}`)}</option>`)}
                  </select>
                </div>
                ${this.colorPicker()}
              `:Ht`<div class="dashed" style="text-align:left">
                ${this.localize("categories.delete_warning")}
              </div>`}
          ${this.primaryButton(this.localize(`categories.${this._op}`),Xi(this._op),()=>this.submit(),!s)}
        </div>
      </div>
    `)}colorPicker(){return Ht`
      <div class="field">
        <label>${this.localize("field.color")}</label>
        <div class="pill-row">
          ${et.map(t=>{const e=Z[t],i=this._color===t;return Ht`<button
              class="pill"
              title=${this.localize(`color.${t}`)}
              style="padding:6px;border-color:${i?e:"var(--w-line)"};${i?`box-shadow:0 0 0 2px ${e}`:""}"
              @click=${()=>this._color=t}
            >
              <span
                class="dot"
                style="width:18px;height:18px;background:${e}"
              ></span>
            </button>`})}
        </div>
      </div>
    `}selectField(t,e,i,s){return Ht`<div class="field">
      <label>${t}</label>
      <select
        .value=${e}
        @change=${t=>s(t.target.value)}
      >
        <option value="" disabled selected=${!e}>${this.localize("field.select")}</option>
        ${i.map(([t,e])=>Ht`<option value=${t}>${e}</option>`)}
      </select>
    </div>`}submit(){const t={operation:this._op};"create"===this._op?(t.parent_id=this._parentId,t.name=this._name,"none"!==this._cardinality&&(t.cardinality=this._cardinality),t.color=this._color):"patch"===this._op?(t.category_id=this._categoryId,this._name&&(t.name=this._name),"none"!==this._cardinality&&(t.cardinality=this._cardinality),ii(this._color)&&(t.color=this._color)):t.category_id=this._categoryId,this.call(f,t,"categories.saved")}};it([_e()],as.prototype,"_op",void 0),it([_e()],as.prototype,"_categoryId",void 0),it([_e()],as.prototype,"_parentId",void 0),it([_e()],as.prototype,"_name",void 0),it([_e()],as.prototype,"_cardinality",void 0),it([_e()],as.prototype,"_color",void 0),as=it([ue("wallet-categories-action-card")],as);let rs=class extends ts{constructor(){super(...arguments),this._op="create",this._accountId="",this._name="",this._type=Q[1],this._currency="",this._initialBalance="",this._color="Turquoise",this._excludeFromStats=!1,this._archived=!1}defaultTitle(){return this.localize("accounts.title")}renderContent(){const t=this.hass?Gi(this.hass):[],e="create"===this._op?!!this._name:!!this._accountId;return this.wrap(Ht`
      <div class="relative">
        ${this.overlay()}
        ${this.head(this.serviceCaption($))}
        ${this.segmented(Qi,this._op,t=>this._op=t,["delete"])}
        <div class="footnote" style="margin-bottom:10px">
          ${this.localize("account_action.delete_unavailable")}
        </div>
        <div class="stack">
          ${"patch"===this._op?Ht`<div class="field">
                <label>${this.localize("field.account")}</label>
                <select
                  .value=${this._accountId}
                  @change=${t=>this._accountId=t.target.value}
                >
                  <option value="" disabled selected=${!this._accountId}>${this.localize("field.select")}</option>
                  ${t.map(t=>Ht`<option value=${t.id}>${t.name}</option>`)}
                </select>
              </div>`:""}
          <div class="field">
            <label>${this.localize("field.name")}</label>
            <input
              .value=${this._name}
              @input=${t=>this._name=t.target.value}
            />
          </div>
          <div class="field">
            <label>${this.localize("account_action.type")}</label>
            <select
              .value=${this._type}
              @change=${t=>this._type=t.target.value}
            >
              ${Q.map(t=>Ht`<option value=${t}>${this.localize(X[t])}</option>`)}
            </select>
          </div>
          ${"create"===this._op?Ht`
                <div class="field">
                  <label>${this.localize("field.currency_code")}</label>
                  <input
                    .value=${this._currency}
                    placeholder="EUR"
                    @input=${t=>this._currency=t.target.value}
                  />
                </div>
                <div class="field">
                  <label>${this.localize("account_action.initial_balance")}</label>
                  <input
                    type="number"
                    step="0.01"
                    .value=${this._initialBalance}
                    @input=${t=>this._initialBalance=t.target.value}
                  />
                </div>
              `:""}
          ${this.colorPicker()}
          <label class="row" style="gap:8px;cursor:pointer">
            <input
              type="checkbox"
              .checked=${this._excludeFromStats}
              @change=${t=>this._excludeFromStats=t.target.checked}
            />
            <span class="label">${this.localize("account_action.exclude_from_stats")}</span>
          </label>
          ${"patch"===this._op?Ht`<label class="row" style="gap:8px;cursor:pointer">
                <input
                  type="checkbox"
                  .checked=${this._archived}
                  @change=${t=>this._archived=t.target.checked}
                />
                <span class="label">${this.localize("field.archived")}</span>
              </label>`:""}
          ${this.primaryButton(this.localize(`account_action.${this._op}`),Xi(this._op),()=>this.submit(),!e)}
        </div>
      </div>
    `)}colorPicker(){return Ht`
      <div class="field">
        <label>${this.localize("field.color")}</label>
        <div class="pill-row">
          ${et.map(t=>{const e=Z[t],i=this._color===t;return Ht`<button
              class="pill"
              title=${this.localize(`color.${t}`)}
              style="padding:6px;border-color:${i?e:"var(--w-line)"};${i?`box-shadow:0 0 0 2px ${e}`:""}"
              @click=${()=>this._color=t}
            >
              <span class="dot" style="width:18px;height:18px;background:${e}"></span>
            </button>`})}
        </div>
      </div>
    `}submit(){if("delete"===this._op)return;const t={operation:this._op};"patch"===this._op&&(t.account_id=this._accountId),this._name&&(t.name=this._name),this._type&&(t.account_type=this._type),"create"===this._op&&(this._currency&&(t.currency_code=this._currency),this._initialBalance&&(t.initial_balance=Number(this._initialBalance))),t.color=this._color,t.exclude_from_stats=this._excludeFromStats,"patch"===this._op&&(t.archived=this._archived),this.call($,t,"account_action.saved")}};it([_e()],rs.prototype,"_op",void 0),it([_e()],rs.prototype,"_accountId",void 0),it([_e()],rs.prototype,"_name",void 0),it([_e()],rs.prototype,"_type",void 0),it([_e()],rs.prototype,"_currency",void 0),it([_e()],rs.prototype,"_initialBalance",void 0),it([_e()],rs.prototype,"_color",void 0),it([_e()],rs.prototype,"_excludeFromStats",void 0),it([_e()],rs.prototype,"_archived",void 0),rs=it([ue("wallet-accounts-action-card")],rs);let os=class extends ts{constructor(){super(...arguments),this._op="create",this._labelId="",this._name="",this._color="Pink",this._archived=!1}defaultTitle(){return this.localize("labels.title")}renderContent(){const t=this.hass?function(t){const e=Le(t);return e?.attributes.labels??[]}(this.hass):[],e="create"===this._op?!!this._name:!!this._labelId;return this.wrap(Ht`
      <div class="relative">
        ${this.overlay()}
        ${this.head(this.serviceCaption(b))}
        ${this.segmented(Qi,this._op,t=>this._op=t,["delete"])}
        <div class="footnote" style="margin-bottom:10px">
          ${this.localize("labels.delete_unavailable")}
        </div>
        <div class="stack">
          ${"patch"===this._op?Ht`<div class="field">
                <label>${this.localize("labels.label")}</label>
                <select
                  .value=${this._labelId}
                  @change=${t=>this._labelId=t.target.value}
                >
                  <option value="" disabled selected=${!this._labelId}>${this.localize("field.select")}</option>
                  ${t.map(t=>Ht`<option value=${t.id}>${t.name}</option>`)}
                </select>
              </div>`:""}
          <div class="field">
            <label>${this.localize("field.name")}</label>
            <input
              .value=${this._name}
              @input=${t=>this._name=t.target.value}
            />
          </div>
          <div class="field">
            <label>${this.localize("field.color")}</label>
            <div class="pill-row">
              ${et.map(t=>{const e=Z[t],i=this._color===t;return Ht`<button
                  class="pill"
                  title=${this.localize(`color.${t}`)}
                  style="padding:6px;border-color:${i?e:"var(--w-line)"};${i?`box-shadow:0 0 0 2px ${e}`:""}"
                  @click=${()=>this._color=t}
                >
                  <span class="dot" style="width:18px;height:18px;background:${e}"></span>
                </button>`})}
            </div>
          </div>
          <label class="row" style="gap:8px;cursor:pointer">
            <input
              type="checkbox"
              .checked=${this._archived}
              @change=${t=>this._archived=t.target.checked}
            />
            <span class="label">${this.localize("field.archived")}</span>
          </label>
          ${this.primaryButton(this.localize(`labels.${this._op}`),Xi(this._op),()=>this.submit(),!e)}
        </div>
      </div>
    `)}submit(){if("delete"===this._op)return;const t={operation:this._op};"patch"===this._op&&(t.label_id=this._labelId),this._name&&(t.name=this._name),t.color=this._color,t.archived=this._archived,this.call(b,t,"labels.saved")}};it([_e()],os.prototype,"_op",void 0),it([_e()],os.prototype,"_labelId",void 0),it([_e()],os.prototype,"_name",void 0),it([_e()],os.prototype,"_color",void 0),it([_e()],os.prototype,"_archived",void 0),os=it([ue("wallet-labels-action-card")],os);let ns=class extends ts{constructor(){super(...arguments),this._tab="orders"}defaultTitle(){return this.localize("automations.title")}ordersEntity(){return this.hass?De(this.hass):void 0}rulesEntity(){return this.hass?Oe(this.hass):void 0}trackGood(){return!Ke(this.ordersEntity())||!Ke(this.rulesEntity())}renderContent(){const t="orders"===this._tab?w:k;return this.wrap(Ht`
      <div class="relative">
        ${this.overlay()}
        ${this.head(this.serviceCaption(t))}
        <div class="segmented" style="margin-bottom:14px">
          ${["orders","rules"].map(t=>Ht`<button
              class=${this._tab===t?"active":""}
              @click=${()=>this._tab=t}
            >
              ${this.localize(`automations.${t}`)}
            </button>`)}
        </div>
        ${"orders"===this._tab?this.renderOrders():this.renderRules()}
      </div>
    `)}renderOrders(){const t=this.ordersEntity();if(Ke(t))return this.seenGood?hi(this.localize("automations.orders_unavailable"),"mdi:calendar-sync"):_i(3);const e=t.attributes.orders??[];return e.length?Ht`
      <div>
        ${e.map(t=>this.row("mdi:calendar-sync",t.name??this.localize("automations.order"),Ht`${this.orderType(t.type)}
            ${t.due_date?Ht`· ${Je(this.hass,t.due_date)}`:""}
            ${void 0!==t.amount?Ht`· ${Ve(this.hass,Xe(t.amount),t.currency)}`:""}`,()=>this.call(w,{standing_order_id:t.id},"action.deleted")))}
      </div>
    `:hi(this.localize("automations.no_orders"),"mdi:calendar-blank")}renderRules(){const t=this.rulesEntity();if(Ke(t))return this.seenGood?hi(this.localize("automations.rules_unavailable"),"mdi:auto-fix"):_i(3);const e=t.attributes.rules??[];return e.length?Ht`
      <div>
        ${e.map(t=>{const e=Array.isArray(t.keywords)?t.keywords.join(", "):t.keywords;return this.row("mdi:auto-fix",t.name??this.localize("automations.rule"),Ht`${t.category?Ht`→ ${t.category}`:""}
            ${e?Ht`· ${e}`:""}`,()=>this.call(k,{record_rule_id:t.id},"action.deleted"))})}
      </div>
    `:hi(this.localize("automations.no_rules"),"mdi:auto-fix")}orderType(t){const e=t?.toLowerCase();return"expense"===e||"income"===e||"transfer"===e?this.localize(`record_type.${e}`):t??""}row(t,e,i,s){return Ht`
      <div class="list-row">
        <div class="avatar" style="background:${si(N,.16)}">
          <ha-icon icon=${t} style="color:${N}"></ha-icon>
        </div>
        <div class="grow col" style="gap:2px">
          <span class="ellipsis" style="font-weight:700">${e}</span>
          <span class="subline">${i}</span>
        </div>
        <button
          class="pill"
          style="padding:8px;background:${si(j,.12)};border-color:transparent"
          title=${this.localize("operation.delete")}
          ?disabled=${this._submitting}
          @click=${s}
        >
          <ha-icon icon="mdi:trash-can-outline" style="color:${j}"></ha-icon>
        </button>
      </div>
    `}getCardSize(){return 5}};it([_e()],ns.prototype,"_tab",void 0),ns=it([ue("wallet-automations-action-card")],ns);let cs=class extends ts{constructor(){super(...arguments),this._filePath=""}defaultTitle(){return this.localize("import_history.title")}available(){return!!this.hass&&He(this.hass,x)}renderContent(){return this.available()?this.wrap(Ht`
      <div class="relative">
        ${this.overlay()}
        ${this.head(this.serviceCaption(x))}
        <div
          class="dashed"
          style="padding:26px;text-align:center;margin-bottom:12px"
        >
          <ha-icon icon="mdi:file-upload-outline" style="--mdc-icon-size:32px"></ha-icon>
          <div style="margin-top:8px">${this.localize("import_history.csv_path")}</div>
        </div>
        <div class="field">
          <label>${this.localize("import_history.file_path")}</label>
          <input
            .value=${this._filePath}
            placeholder="/config/wallet_export.csv"
            @input=${t=>this._filePath=t.target.value}
          />
        </div>
        <div class="footnote">
          ${this.localize("import_history.help")}
        </div>
        <button
          class="btn"
          style="background:var(--w-text);color:var(--w-surface);margin-top:12px"
          ?disabled=${!this._filePath||this._submitting}
          @click=${()=>this.call(x,{file_path:this._filePath},"import_history.started")}
        >
          ${this.localize(this._submitting?"import_history.importing":"import_history.import")}
        </button>
      </div>
    `):this.wrap(Ht`
        ${this.head(this.serviceCaption(x))}
        <div class="dashed" style="text-align:left">
          <strong>${this.localize("import_history.coming")}</strong>
          ${ai(this.hass,"import_history.unavailable",`${t}.${x}`)}
        </div>
      `)}};it([_e()],cs.prototype,"_filePath",void 0),cs=it([ue("wallet-import-history-card")],cs);const ls=[["wallet-cash-flow-card","Wallet · Cash Flow","Net income vs expense with a VS-previous chip."],["wallet-cash-flow-trend-card","Wallet · Cash Flow Trend","Monthly income/expense bars + net line (LTS)."],["wallet-spending-card","Wallet · Spending","Spending gauge with total and VS-previous."],["wallet-nature-of-spending-card","Wallet · Nature of Spending","Must / Need / Want split."],["wallet-balance-by-currencies-card","Wallet · Balance by Currencies","One bar per currency, never merged."],["wallet-spending-by-categories-card","Wallet · Spending by Categories","Category bars for the period."],["wallet-credit-limits-card","Wallet · Credit Limits","Credit balance / limit utilization."],["wallet-balance-trend-card","Wallet · Balance Trend","Balance area chart over time (LTS)."],["wallet-expenses-structure-card","Wallet · Expenses Structure","Donut of expense shares by category."],["wallet-period-comparison-card","Wallet · Period to Period","Compare metric across three windows (LTS)."],["wallet-last-records-card","Wallet · Last Records","Most recent records list."],["wallet-accounts-card","Wallet · Accounts","Account balances with sync status."],["wallet-quick-add-card","Wallet · Quick Add","Keypad cash entry → add_record."],["wallet-records-action-card","Wallet · Records (write)","Add / edit / delete records."],["wallet-transfer-card","Wallet · Transfer","Account-to-account transfer."],["wallet-budgets-action-card","Wallet · Budgets (write)","Create / patch / delete budgets."],["wallet-categories-action-card","Wallet · Categories (write)","Manage custom categories."],["wallet-accounts-action-card","Wallet · Accounts (write)","Create / patch accounts."],["wallet-labels-action-card","Wallet · Labels (write)","Create / patch labels."],["wallet-automations-action-card","Wallet · Automations","Delete standing orders / record rules."],["wallet-import-history-card","Wallet · Import History","Seed LTS from a CSV export (0.1.x)."]].map(([t,e,i])=>({type:t,name:e,description:i}));window.customCards=window.customCards??[];for(const t of ls)window.customCards.push({type:t.type,name:t.name,description:t.description,preview:!0,documentationURL:"https://github.com/nuggetz/ha-wallet#dashboard-cards"});console.info("%c ha-wallet-card %c v0.1.4 ","color:#0B0E14;background:#C6FF3A;font-weight:700;border-radius:4px 0 0 4px;padding:2px 6px","color:#fff;background:#FF7A1A;font-weight:700;border-radius:0 4px 4px 0;padding:2px 6px");var ds=Object.freeze({__proto__:null});

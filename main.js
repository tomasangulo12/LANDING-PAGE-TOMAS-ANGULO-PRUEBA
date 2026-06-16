(function () {
  "use strict";

  var data = window.__BRAND__ || {};
  var currency = "pen";
  var selectedService = "";

  var $ = function(s,p){ return (p||document).querySelector(s); };
  var $$ = function(s,p){ return Array.from((p||document).querySelectorAll(s)); };
  var esc = function(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}); };
  function safe(fn,n){ try{fn();}catch(e){console.warn("["+n+"]",e);} }

  /* ── SPLASH ── */
  function initSplash(){
    var el = $("#splash");
    if(!el) return;
    var hide = function(){ el.classList.add("is-hidden"); setTimeout(function(){ el.style.display="none"; },800); };
    setTimeout(hide, 2500);
    window.addEventListener("load", function(){ setTimeout(hide,400); },{once:true});
  }

  /* ── NAV ── */
  function initNav(){
    var nav = $("#nav");
    var toggle = $(".nav-toggle");
    var mobile = $("#nav-mobile");
    if(!nav) return;
    window.addEventListener("scroll", function(){
      nav.classList.toggle("is-scrolled", window.scrollY > 60);
    },{passive:true});
    if(toggle && mobile){
      toggle.addEventListener("click", function(){
        var open = mobile.classList.toggle("is-open");
        toggle.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open);
      });
      $$(".nav-mobile-link").forEach(function(l){
        l.addEventListener("click", function(){
          mobile.classList.remove("is-open");
          toggle.classList.remove("is-open");
          toggle.setAttribute("aria-expanded","false");
        });
      });
    }
    // Wire social links from manifest
    $$("[data-social]").forEach(function(el){
      var key = el.getAttribute("data-social");
      if(data.social && data.social[key]) el.href = data.social[key];
    });
  }

  /* ── REVEAL ── */
  function initReveals(){
    var els = $$(".reveal");
    if(!els.length) return;
    if(!("IntersectionObserver" in window)){
      els.forEach(function(el){ el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    },{threshold:0.05,rootMargin:"0px 0px -40px 0px"});
    els.forEach(function(el){ io.observe(el); });
    setTimeout(function(){ els.forEach(function(el){ el.classList.add("is-visible"); }); }, 6000);
  }

  /* ── COUNT-UP ── */
  function initCountUp(){
    var nums = $$("[data-count-to]");
    if(!nums.length) return;
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(!e.isIntersecting) return;
        io.unobserve(e.target);
        var el = e.target;
        var end = parseInt(el.getAttribute("data-count-to"),10);
        var start = performance.now();
        var dur = 1400;
        (function tick(now){
          var p = Math.min((now-start)/dur,1);
          var ease = 1-Math.pow(1-p,3);
          el.textContent = Math.round(ease*end);
          if(p<1) requestAnimationFrame(tick);
        })(start);
      });
    },{threshold:0.5});
    nums.forEach(function(n){ io.observe(n); });
  }

  /* ── SERVICE SELECTION (Agendar buttons → contact form) ── */
  function setSelectedService(name){
    selectedService = name;
    // Badge
    var badge   = $("#service-badge");
    var badgeTxt= $("#badge-text");
    if(badge && badgeTxt){ badge.hidden = !name; badgeTxt.textContent = name; }
    // Calendar note
    var note = $("#calendar-service-note");
    var noteN= $("#calendar-service-name");
    if(note && noteN){ note.hidden = !name; noteN.textContent = name; }
    // Select
    var sel = $("#cf-service");
    var lbl = $("#preselect-label");
    if(sel){ sel.value = name; sel.classList.toggle("is-active", !!name); }
    if(lbl){ lbl.hidden = !name; }
    // Textarea placeholder
    var ta = $("#cf-msg");
    if(ta) ta.placeholder = name ? "Cuéntame sobre tu interés en "+name+"..." : "¿Qué te trae aquí?";
  }

  function initServiceBadge(){
    var close = $("#badge-close");
    if(close) close.addEventListener("click", function(){ setSelectedService(""); });
  }

  /* ── MOUNT SERVICES ── */
  function mountServices(){
    var target = $("[data-services]");
    if(!target || target.children.length>0 || !data.services) return;
    // Populate select in contact form
    var sel = $("#cf-service");
    if(sel){
      data.services.forEach(function(s){
        var opt = document.createElement("option");
        opt.value = s.name; opt.textContent = s.name;
        sel.appendChild(opt);
      });
    }
    target.innerHTML = data.services.map(function(s){
      return '<div class="service-card">'+
        '<div class="service-img">'+
          '<img src="'+esc(s.img)+'" alt="'+esc(s.name)+'" loading="lazy" style="object-position:'+esc(s.pos)+'"/>'+
          '<div class="service-img-overlay"></div>'+
          '<span class="service-img-badge">'+esc(s.name)+'</span>'+
        '</div>'+
        '<div class="service-body">'+
          '<h3 class="service-name">'+esc(s.name)+'</h3>'+
          '<p class="service-desc">'+esc(s.desc)+'</p>'+
          '<div class="service-footer">'+
            '<span class="service-price">Desde '+esc(s.price)+'</span>'+
            '<button class="service-btn" data-service="'+esc(s.name)+'">Agendar →</button>'+
          '</div>'+
        '</div>'+
      '</div>';
    }).join("");

    // Wire Agendar buttons
    $$(".service-btn").forEach(function(btn){
      btn.addEventListener("click", function(){
        var name = btn.getAttribute("data-service");
        setSelectedService(name);
        var contactEl = document.getElementById("contacto");
        if(contactEl) contactEl.scrollIntoView({behavior:"smooth",block:"start"});
      });
    });
  }

  /* ── MOUNT COURSES ── */
  function mountCourses(){
    var target = $("[data-courses]");
    if(!target || !data.courses) return;
    function render(){
      target.innerHTML = data.courses.map(function(c){
        var price = currency==="usd" ? "$ "+c.price_usd+" USD" : "S/ "+c.price_pen;
        return '<div class="course-card">'+
          '<div class="course-img">'+esc(c.icon)+'</div>'+
          '<div class="course-body">'+
            '<p class="course-tag">'+esc(c.duration)+'</p>'+
            '<h3 class="course-name">'+esc(c.name)+'</h3>'+
            '<p class="course-desc">'+esc(c.desc)+'</p>'+
            '<div class="course-footer">'+
              '<div><div class="course-price">'+esc(price)+'</div><div class="course-price-sub">Acceso de por vida</div></div>'+
              '<button class="course-btn">Inscribirme</button>'+
            '</div>'+
          '</div>'+
        '</div>';
      }).join("");
    }
    render();
    $$(".currency-btn").forEach(function(btn){
      btn.addEventListener("click", function(){
        currency = btn.getAttribute("data-currency");
        $$(".currency-btn").forEach(function(b){ b.classList.toggle("active",b===btn); });
        render();
      });
    });
  }

  /* ── MODAL DE PAGO ── */
  var modalBook = null;
  var modalCurrency = "pen";

  function buildPayUrl(book, method) {
    var payment = data.payment || {};
    var amount = modalCurrency === "usd" ? book.price_usd : book.price_pen;
    var currency = modalCurrency === "usd" ? "USD" : "PEN";
    var name = encodeURIComponent(book.name);
    if(method === "stripe")  return (payment.stripe_base  || "#") + "?amount="+amount+"&currency="+currency+"&description="+name;
    if(method === "paypal")  return (payment.paypal_base  || "#") + "/"+amount+currency+"?description="+name;
    if(method === "yape")    return "https://wa.me/51999000000?text=Hola%20Tomás%2C%20quiero%20comprar%20el%20libro%3A%20"+name;
    return "#";
  }

  function openModal(book) {
    modalBook = book;
    modalCurrency = "pen";
    var overlay = $("#payment-modal");
    if(!overlay) return;
    overlay.hidden = false;
    setTimeout(function(){ overlay.classList.add("is-open"); }, 10);
    $("#modal-book-img").src  = book.img;
    $("#modal-book-img").alt  = book.name;
    $("#modal-book-name").textContent = book.name;
    updateModalPrice();
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    var overlay = $("#payment-modal");
    if(!overlay) return;
    overlay.classList.remove("is-open");
    setTimeout(function(){ overlay.hidden = true; }, 320);
    document.body.style.overflow = "";
    modalBook = null;
  }

  function updateModalPrice() {
    if(!modalBook) return;
    var price = modalCurrency === "usd"
      ? "$ "+modalBook.price_usd+" USD"
      : "S/ "+modalBook.price_pen;
    var el = $("#modal-book-price");
    if(el) el.textContent = price;
  }

  function initModal() {
    var closeBtn = $("#modal-close");
    var overlay  = $("#payment-modal");
    if(closeBtn) closeBtn.addEventListener("click", closeModal);
    if(overlay)  overlay.addEventListener("click", function(e){ if(e.target===overlay) closeModal(); });

    // Modal currency toggle
    $$("[data-modal-currency]").forEach(function(btn){
      btn.addEventListener("click", function(){
        modalCurrency = btn.getAttribute("data-modal-currency");
        $$("[data-modal-currency]").forEach(function(b){ b.classList.toggle("active", b===btn); });
        updateModalPrice();
      });
    });

    // Payment buttons
    var stripe = $("#pay-stripe");
    var paypal = $("#pay-paypal");
    var yape   = $("#pay-yape");
    if(stripe) stripe.addEventListener("click", function(){ if(modalBook) window.open(buildPayUrl(modalBook,"stripe"),"_blank"); });
    if(paypal) paypal.addEventListener("click", function(){ if(modalBook) window.open(buildPayUrl(modalBook,"paypal"),"_blank"); });
    if(yape)   yape.addEventListener("click",   function(){ if(modalBook) window.open(buildPayUrl(modalBook,"yape"),  "_blank"); });

    // ESC key
    document.addEventListener("keydown", function(e){ if(e.key==="Escape") closeModal(); });
  }

  /* ── MOUNT BOOKS ── */
  var bookCurrency = "pen";

  function mountBooks(){
    var target = $("[data-books]");
    if(!target || !data.books) return;

    // Build category filters
    var filtersEl = $("#books-filters");
    if(filtersEl && !filtersEl.children.length) {
      var cats = ["Todos"].concat(data.books.reduce(function(acc,b){ if(acc.indexOf(b.tag)===-1) acc.push(b.tag); return acc; },[]));
      filtersEl.innerHTML = cats.map(function(c){
        return '<button class="book-filter-btn'+(c==="Todos"?" active":"")+'" data-filter="'+esc(c)+'">'+esc(c)+'</button>';
      }).join("");
      $$(".book-filter-btn").forEach(function(btn){
        btn.addEventListener("click", function(){
          $$(".book-filter-btn").forEach(function(b){ b.classList.remove("active"); });
          btn.classList.add("active");
          var filter = btn.getAttribute("data-filter");
          $$(".book-card").forEach(function(card){
            card.classList.toggle("is-hidden", filter!=="Todos" && card.getAttribute("data-tag")!==filter);
          });
        });
      });
    }

    // Render books
    target.innerHTML = data.books.map(function(b,i){
      var price = bookCurrency==="usd" ? "$ "+b.price_usd : "S/ "+b.price_pen;
      return '<div class="book-card" data-tag="'+esc(b.tag)+'" data-index="'+i+'">'+
        '<div class="book-cover-wrap">'+
          '<img src="'+esc(b.img)+'" alt="Portada de '+esc(b.name)+'" loading="lazy"/>'+
          '<span class="book-cover-tag">'+esc(b.tag)+'</span>'+
        '</div>'+
        '<div class="book-body">'+
          '<h3 class="book-title">'+esc(b.name)+'</h3>'+
          '<p class="book-desc-short">'+esc(b.desc)+'</p>'+
          '<div class="book-buy-row">'+
            '<span class="book-price" data-book-price="'+i+'">'+esc(price)+'</span>'+
            '<button class="book-buy-btn" data-book-index="'+i+'">Comprar →</button>'+
          '</div>'+
        '</div>'+
      '</div>';
    }).join("");

    // Wire buy buttons
    $$(".book-buy-btn").forEach(function(btn){
      btn.addEventListener("click", function(){
        var idx = parseInt(btn.getAttribute("data-book-index"),10);
        openModal(data.books[idx]);
      });
    });

    // Book currency toggle
    $$("[data-book-currency]").forEach(function(btn){
      btn.addEventListener("click", function(){
        bookCurrency = btn.getAttribute("data-book-currency");
        $$("[data-book-currency]").forEach(function(b){ b.classList.toggle("active",b===btn); });
        $$("[data-book-price]").forEach(function(el){
          var idx = parseInt(el.getAttribute("data-book-price"),10);
          var b = data.books[idx];
          el.textContent = bookCurrency==="usd" ? "$ "+b.price_usd : "S/ "+b.price_pen;
        });
      });
    });
  }

  /* ── MOUNT TESTIMONIALS ── */
  function mountTestimonials(){
    var target = $("[data-testimonials]");
    if(!target || target.children.length>0 || !data.testimonials) return;
    target.innerHTML = data.testimonials.map(function(t){
      return '<div class="testimonial-card">'+
        '<p class="testimonial-text">"'+esc(t.text)+'"</p>'+
        '<div class="testimonial-author">'+
          '<div class="testimonial-avatar">'+esc(t.initials)+'</div>'+
          '<div><div class="testimonial-name">'+esc(t.name)+'</div>'+
          '<div class="testimonial-job">'+esc(t.job)+'</div></div>'+
        '</div>'+
      '</div>';
    }).join("");
  }

  /* ── MOUNT BLOG ── */
  function mountBlog(){
    var target = $("[data-posts]");
    if(!target || target.children.length>0 || !data.posts) return;
    target.innerHTML = data.posts.map(function(p){
      return '<article class="post-card">'+
        '<div class="post-img">'+esc(p.emoji)+'</div>'+
        '<div class="post-body">'+
          '<div class="post-meta"><span class="post-tag">'+esc(p.tag)+'</span><span class="post-date">'+esc(p.date)+'</span></div>'+
          '<h3 class="post-title">'+esc(p.title)+'</h3>'+
          '<p class="post-excerpt">'+esc(p.excerpt)+'</p>'+
        '</div>'+
      '</article>';
    }).join("");
  }

  /* ── MOUNT FOOTER ── */
  function mountFooter(){
    var socialEl = $("[data-footer-social]");
    if(socialEl && data.social){
      socialEl.innerHTML = Object.keys(data.social).map(function(k){
        return '<a href="'+esc(data.social[k])+'" target="_blank" rel="noopener" aria-label="'+k+'">'+k.toUpperCase().slice(0,2)+'</a>';
      }).join("");
    }
    var servicesEl = $("[data-footer-services]");
    if(servicesEl && data.services){
      servicesEl.innerHTML = data.services.map(function(s){
        return '<a href="#servicios">'+esc(s.name)+'</a>';
      }).join("");
    }
  }

  /* ── CONTACT FORM ── */
  function initContactForm(){
    var form  = $("#contact-form");
    var btn   = $("#form-submit");
    var succ  = $("#form-success");
    if(!form) return;
    form.addEventListener("submit", function(e){
      e.preventDefault();
      if(btn){ $(".btn-text",btn).hidden=true; $(".btn-loading",btn).hidden=false; btn.disabled=true; }
      setTimeout(function(){
        if(succ){ succ.hidden=false; form.style.display="none"; }
      },1500);
    });
  }

  /* ── SMOOTH SCROLL ── */
  function initSmoothScroll(){
    document.addEventListener("click", function(e){
      var a = e.target.closest("a[href^='#']");
      if(!a) return;
      var id = a.getAttribute("href").slice(1);
      var el = document.getElementById(id);
      if(!el) return;
      e.preventDefault();
      el.scrollIntoView({behavior:"smooth",block:"start"});
    });
  }

  /* ── GSAP ANIMATIONS ── */
  function initGSAP(){
    if(!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    var heroBg = $(".hero-gradient");
    if(heroBg){
      gsap.to(heroBg,{yPercent:18,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1.5}});
    }
  }

  /* ── BOOT ── */
  function boot(){
    safe(mountServices,    "mountServices");
    safe(mountCourses,     "mountCourses");
    safe(mountBooks,       "mountBooks");
    safe(mountTestimonials,"mountTestimonials");
    safe(mountBlog,        "mountBlog");
    safe(mountFooter,      "mountFooter");
    safe(initSplash,       "initSplash");
    safe(initNav,          "initNav");
    safe(initReveals,      "initReveals");
    safe(initCountUp,      "initCountUp");
    safe(initModal,        "initModal");
    safe(initServiceBadge, "initServiceBadge");
    safe(initContactForm,  "initContactForm");
    safe(initSmoothScroll, "initSmoothScroll");
    safe(initGSAP,         "initGSAP");
    // Re-observe dynamically injected cards
    setTimeout(function(){
      var newEls = $$(".reveal:not(.is-visible)");
      var io2 = new IntersectionObserver(function(entries){
        entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("is-visible"); io2.unobserve(e.target); } });
      },{threshold:0.05});
      newEls.forEach(function(el){ io2.observe(el); });
      setTimeout(function(){ newEls.forEach(function(el){ el.classList.add("is-visible"); }); },6000);
    },200);
    document.documentElement.classList.add("is-ready");
  }

  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",boot);
  } else { boot(); }
})();

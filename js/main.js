document.addEventListener("DOMContentLoaded", () => {
  initSlider();
  loadItems("json/tohome_bargain.json", "#bargain-list", "grid");
  loadItems("json/tohome_new.json", "#new-list", "grid");
  loadItems("json/tohome_special.json", "#special-list", "list");
});

async function initSlider() {
  const res = await fetch("json/tohome_banner.json");
  const data = await res.json();
  let idx = 0;
  const imgTag = document.getElementById("bannerImg");
  if(imgTag && data.length > 0) {
    setInterval(() => {
      idx = (idx + 1) % data.length;
      imgTag.src = data[idx].main_img;
    }, 3000);
  }
}

async function loadItems(url, selector, type) {
  const res = await fetch(url);
  const data = await res.json();
  const box = document.querySelector(selector);
  if(!box) return;

  data.forEach(item => {
    if(type === "grid") {
      // 정가가 판매가보다 높을 때만 취소선 가격 출력
      const originalPriceText = (item.original_price && item.original_price > item.price) 
                                ? `<span class="original-price">${item.original_price.toLocaleString()}원</span>` : "";

      box.innerHTML += `
        <div class="product-card">
          <div class="img-box">
            <img src="${item.main_img}" alt="${item.name}">
            ${item.discount && item.discount !== '0%' ? `<div class="discount-badge">${item.discount}</div>` : ""}
          </div>
          <div class="product-info">
            <h4>${item.name}</h4>
            <div class="price-area">
              <span class="current-price">${item.price.toLocaleString()}원</span>
              ${originalPriceText}
            </div>
            <div class="cart-btn-mock">🛒</div>
          </div>
        </div>
      `;
    } else {
      // 오일 특집 가로형 리스트
      box.innerHTML += `
        <div class="special-item">
          <div class="img-box"><img src="${item.main_img}" alt="${item.name}"></div>
          <div class="product-info">
            <h4>${item.name}</h4>
            <span class="current-price">${item.price.toLocaleString()}원</span>
            <div class="cart-btn-mock" style="width:30px; height:30px; font-size:14px; bottom:15px;">🛒</div>
          </div>
        </div>
      `;
    }
  });
}
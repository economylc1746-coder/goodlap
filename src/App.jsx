import React from 'react';
import './index.css';

function App() {
  return (
    <>
      {/* Header Navigation */}
      <header className="header">
        <div className="container header-content">
          <div className="logo">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM11 19.93C7.05 19.43 4 16.05 4 12C4 7.95 7.05 4.57 11 4.07V19.93ZM13 4.07C16.95 4.57 20 7.95 20 12C20 16.05 16.95 19.43 13 19.93V4.07Z" fill="#1E4620"/>
            </svg>
            Good Lab
          </div>
          <nav>
            <ul className="nav-list">
              <li><a href="#philosophy" className="nav-link">브랜드 철학</a></li>
              <li><a href="#best-sellers" className="nav-link">베스트 상품</a></li>
              <li><a href="#reviews" className="nav-link">고객 후기</a></li>
              <li><a href="#faq" className="nav-link">이용안내/FAQ</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-image-container">
            <img src="/images/hero_banner_image_1779189452822.png" alt="건강하고 활기찬 일상을 위한 굿랩 프리미엄 자석 건강팔찌" />
          </div>
          <div className="container">
            <div className="hero-content">
              <h1 className="hero-title">일상에 건강을 연구하다,<br />Good Lab</h1>
              <p className="hero-subtitle">중장년층의 활기찬 내일을 위해 안전하고 과학적인 건강 액세서리를 제안합니다.</p>
              <a href="#best-sellers" className="btn btn-primary btn-large">지금 쇼핑하기</a>
            </div>
          </div>
        </section>

        {/* Brand Philosophy Section */}
        <section id="philosophy" className="section">
          <div className="container">
            <h2 className="section-title">왜 굿랩(Good Lab)일까요?</h2>
            <div className="philosophy-grid">
              <div className="philosophy-card">
                <div className="philosophy-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                </div>
                <h3>프리미엄 마그네틱 기술</h3>
                <p>과학적으로 설계된 자력으로 일상의 컨디션 회복과 활력에 도움을 줍니다.</p>
              </div>
              <div className="philosophy-card">
                <div className="philosophy-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </div>
                <h3>인체공학적 디자인</h3>
                <p>오랜 시간 착용해도 불편함 없는 가벼운 무게와 편안한 착용감을 제공합니다.</p>
              </div>
              <div className="philosophy-card">
                <div className="philosophy-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                </div>
                <h3>검증된 안전한 소재</h3>
                <p>피부 자극이 적은 프리미엄 소재만을 사용하여 안심하고 착용할 수 있습니다.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Best Sellers Section */}
        <section id="best-sellers" className="section-alt">
          <div className="container">
            <h2 className="section-title">베스트 상품</h2>
            <div className="product-grid">
              {/* Product 1 */}
              <div className="product-card">
                <div className="product-image">
                  <img src="/images/product_bracelet_1779189468546.png" alt="프리미엄 티타늄 자석 팔찌" />
                </div>
                <div className="product-info">
                  <h3 className="product-title">프리미엄 티타늄 자석 팔찌</h3>
                  <div className="product-price">89,000원</div>
                  <button className="btn btn-primary">구매하기</button>
                </div>
              </div>
              
              {/* Product 2 */}
              <div className="product-card">
                <div className="product-image">
                  <img src="/images/product_necklace_1779189483514.png" alt="굿랩 시그니처 건강 목걸이" />
                </div>
                <div className="product-info">
                  <h3 className="product-title">굿랩 시그니처 건강 목걸이</h3>
                  <div className="product-price">115,000원</div>
                  <button className="btn btn-primary">구매하기</button>
                </div>
              </div>

              {/* Product 3 */}
              <div className="product-card">
                <div className="product-image">
                  <img src="/images/product_knee_band_1779189508342.png" alt="에어로 무릎 보호대" />
                </div>
                <div className="product-info">
                  <h3 className="product-title">에어로 무릎 보호대 (2개입)</h3>
                  <div className="product-price">45,000원</div>
                  <button className="btn btn-primary">구매하기</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="section">
          <div className="container">
            <h2 className="section-title">고객 후기</h2>
            <div className="review-grid">
              <div className="review-card">
                <div className="review-stars">★★★★★</div>
                <p className="review-text">"팔목이 자주 시큰거렸는데, 이 팔찌를 차고 나서부터는 한결 가볍고 부드러워진 느낌입니다. 디자인도 고급스러워서 외출할 때 항상 착용하고 있어요."</p>
                <div className="review-author">김형석 님 (58세)</div>
              </div>
              <div className="review-card">
                <div className="review-stars">★★★★★</div>
                <p className="review-text">"아내가 선물해줘서 반신반의하며 목걸이를 착용해 보았습니다. 아침에 일어날 때 몸이 좀 더 개운한 것 같아 주변 친구들에게도 추천하고 있습니다."</p>
                <div className="review-author">박창민 님 (62세)</div>
              </div>
              <div className="review-card">
                <div className="review-stars">★★★★★</div>
                <p className="review-text">"무릎 보호대는 답답해서 잘 안 하게 되는데, 굿랩 제품은 통기성이 좋아서 하루 종일 차고 있어도 편안합니다. 등산할 때 필수품이 되었어요."</p>
                <div className="review-author">이정숙 님 (55세)</div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="section-alt">
          <div className="container">
            <h2 className="section-title">이용안내 / FAQ</h2>
            <div className="faq-list">
              <div className="faq-item">
                <h3 className="faq-question">팔찌 사이즈는 어떻게 선택하나요?</h3>
                <p className="faq-answer">손목 둘레를 줄자로 잰 후, 1~1.5cm 정도 여유 있게 착용하시는 것을 권장합니다. 상세페이지의 사이즈 가이드를 참고해 주세요.</p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">배송은 얼마나 걸리나요?</h3>
                <p className="faq-answer">평일 오후 2시 이전 결제 건은 당일 출고되며, 보통 1~2영업일 내에 받아보실 수 있습니다.</p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">금속 알레르기가 있는데 착용해도 괜찮을까요?</h3>
                <p className="faq-answer">굿랩의 프리미엄 라인은 의료용 등급의 안전한 소재(티타늄 등)를 사용하여 금속 알레르기 반응을 최소화하였습니다. 다만, 피부가 매우 예민하신 분들은 전문가와 상담 후 착용을 권장합니다.</p>
              </div>
              <div className="faq-item">
                <h3 className="faq-question">물에 닿아도 되나요?</h3>
                <p className="faq-answer">일상적인 생활 방수는 가능하나, 제품의 수명과 위생을 위해 샤워, 수영, 사우나 시에는 착용을 피해 주시기 바랍니다.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h2>Good Lab</h2>
              <p>중장년층을 위한 프리미엄 건강 솔루션</p>
              <br />
              <p>고객센터: 1588-0000</p>
              <p>운영시간: 평일 09:00 - 18:00 (주말/공휴일 휴무)</p>
            </div>
            <div className="footer-links">
              <h3>이용 안내</h3>
              <ul>
                <li><a href="#">회사소개</a></li>
                <li><a href="#">이용약관</a></li>
                <li><a href="#">개인정보처리방침</a></li>
                <li><a href="#">교환/반품 안내</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Good Lab. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;

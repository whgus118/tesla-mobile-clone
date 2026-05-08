import React from 'react';

export default function ModelSection() {
  return (
    <section id="sec01">
      <div className="sec01-cardlist">
        <div className="sec01-card item01">
          <h3>미드사이즈 SUV</h3>
          <div className="bottom-text">
            <h2 className="nanum-gothic-extrabold">Model Y</h2>
            <div className="btn-wrap">
              <button className="btn-blue">주문하기</button>
              <button className="btn-white">자세히 알아보기</button>
            </div>
          </div>
        </div>
        <div className="sec01-card item02">
          <h3>유틸리티 트럭</h3>
          <div className="bottom-text">
            <h2 className="nanum-gothic-extrabold">CYBERTRUCK</h2>
            <div className="btn-wrap">
              <button className="btn-blue">주문하기</button>
              <button className="btn-white">자세히 알아보기</button>
            </div>
          </div>
        </div>
      </div>
      <div className="indicator">
        <div className="active"></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </section>
  );
}

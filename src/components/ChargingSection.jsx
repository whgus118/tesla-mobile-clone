import React from 'react';
// import { Zap, BatteryCharging } from 'lucide-react';
import icon1 from '../assets/icons/energy.svg';
import icon2 from '../assets/icons/outlet.svg';


export default function ChargingSection() {
  return (
    <section id="sec04">
      <div className="sec04-img"></div>
      <div className="sec04-txt">
        <div className="sec04-txt-1">
          <h2 className="nanum-gothic-extrabold">충전</h2>
          <p>
            주변에서 이용 가능한 Tesla 수퍼차저 및 데스티네이션 차저
            네트워크를 확인해보세요.
          </p>
        </div>
        <div className="sec04-txt-2">
          <div className="sec04-txt-icons">
            <div className="sec04-txt-icons-num">
              <h2 className="nanum-gothic-extrabold">7,342</h2>
              <img src={icon1} alt="수퍼차저 번개 아이콘" />
            </div>
            <p>수퍼차저</p>
          </div>
          <div className="sec04-txt-icons">
            <div className="sec04-txt-icons-num">
              <h2 className="nanum-gothic-extrabold">711</h2>
              <img src={icon2} alt="수퍼차저 콘센트 아이콘" />
            </div>
            <p>데스티네이션 차저</p>
          </div>
        </div>
        <div className="btn-wrap">
          <button className="btn-black">충전 네트워크 보기</button>
          <button className="btn-white">자세히 알아보기</button>
        </div>
      </div>
    </section>
  );
}

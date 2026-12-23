/* 현장 가이드북 모듈 - 항목 추가: SECTIONS 배열에 객체 1개 추가 + CHANGELOG 한 줄 */
const GUIDE_VERSION = '1.26.3';
const CHANGELOG = [
  ['1.26.3', '2026-12-22', '내 가공 데이터 항목 순서 변경: 소재, 공구, S, F, Ap, Ae, 메모'],
  ['1.26.2', '2026-12-22', '표가 있으면 화면이 옆으로 벗어나던 문제 수정, 내보내기 공유 개선(.txt·글자 공유), 복사/붙여넣기 추가'],
  ['1.26.1', '2026-12-22', '1.26.0에서 삭제했던 항목 복원: 추천 절삭조건, PCD 좌표, 테이퍼, 분수 인치 드릴, GD&T 기호'],
  ['1.26.0', '2026-12-22', 'CNC 절삭조건 앱과 겹치는 항목 삭제: 추천 절삭조건, PCD 좌표, 테이퍼, 분수 인치 드릴, GD&T 기호'],
  ['1.25.1', '2026-12-22', '재질 대응표: 경도(HB) 열을 삭제하고 비중 열로 복원'],
  ['1.25.0', '2026-12-22', '내보내기: 폰은 공유 화면, PC는 저장 위치 선택 창, 미지원 환경은 다운로드로 처리'],
  ['1.24.1', '2026-12-22', '리지드탭 F값 도구 삭제, 내 가공 데이터를 이전 형태(소재·공구·Ap·Ae·S·F·메모)로 복원'],
  ['1.24.0', '2026-12-22', '내 가공 데이터: 공구 지름·날 수·Vc·fz 추가(비워두면 자동 계산)'],
  ['1.23.2', '2026-12-22', '소재 중량 계산: 원봉 → 환봉, 사각봉·판재 → 각재·판재 표기 변경'],
  ['1.23.1', '2026-12-22', '재질 대응표: 비중 열을 경도(HB)로 변경'],
  ['1.23.0', '2026-12-22', '삼각형 도구를 그림 위에 직접 입력하는 방식으로 변경(직각삼각형, 일반 삼각형), 나머지 값은 칸 안에 자동 표시'],
  ['1.22.0', '2026-12-22', '내 가공 데이터: 소재·공구·Ap·Ae·S·F 저장, 검색, 삭제, 파일 내보내기/가져오기'],
  ['1.21.0', '2026-12-22', '계산: 일반 삼각형 풀이(변·각 3개로 나머지 계산, 면적·둘레) 추가'],
  ['1.20.0', '2026-12-22', '계산: 삼각함수(X·Y·L·각도) 도구 추가, 소재 중량에 테프론(PTFE)·아크릴(PMMA) 추가'],
  ['1.19.1', '2026-12-22', '소재 중량 계산에 PEEK 추가, 아세탈 표기를 아세탈(POM)으로 정리'],
  ['1.19.0', '2026-12-22', '계산: 소재 중량 계산(원봉, 사각봉·판재, 파이프) 추가'],
  ['1.18.5', '2026-12-22', '볼트·너트 렌치 크기, 가공 방법별 Ra 범위 삭제'],
  ['1.18.4', '2026-12-19', '변경 이력을 별도 분류(앱 정보)의 목록으로 분리'],
  ['1.18.3', '2026-12-19', '변경 이력을 접어서 표시(버전만 보이고 누르면 펼침)'],
  ['1.18.2', '2026-12-19', '오링을 별도 분류로 분리, 리머 기초홀을 \'나사·탭\'으로 이동'],
  ['1.18.1', '2026-12-19', '캡스크류·렌치 크기를 \'나사·탭\' 분류로 이동하고 나사 항목 순서 정리'],
  ['1.18.0', '2026-12-19', '캡스크류·렌치·키·핀·UNC탭·리머·분수드릴·재질대응·경도표 추가, 계산 도구 6종(추천절삭조건, 리지드탭F, 커습, PCD, 테이퍼, 사인바), 목록을 분류별 접기/펼치기로 정리'],
  ['1.17.1', '2026-12-19', 'FSWizard 통합은 보류(도구 탭 제거)'],
  ['1.16.0', '2026-12-19', '오링 전체 규격표 반영(P 192, G 125, S 87, V 62, GS 22종) + 내경으로 가까운 오링 찾기'],
  ['1.15.1', '2026-12-19', '소형 베어링 확대: 내경 1~9mm (68x, 69x, 60x, 62x 계열)'],
  ['1.15.0', '2026-12-19', '베어링, 오링(P/G), 스냅링(C형 축용/구멍용, E형) 추가. v1.14.0 항목(끼워맞춤, 거칠기, GD&T)이 안 보이던 문제 수정'],
  ['1.14.2', '2026-12-19', '탭 표기 \'밑구멍\' → \'기초홀\'로 변경'],
  ['1.14.1', '2026-12-19', '탭 표기 \'하공\' → \'밑구멍\'으로 변경(검색은 \'하공\'도 가능)'],
  ['1.14.0', '2026-12-19', 'ISO 끼워맞춤(공차 계산기), 표면거칠기, GD&T 기호 추가'],
  ['1.13.1', '2026-12-19', '검색 개선: G54~G59 같은 범위 코드, G1/G01 표기, 공백 무시'],
  ['1.13.0', '2026-12-19', '가이드북 신설: 미터탭, 파이프탭, 리코일, FANUC G/M코드'],
];
const SECTIONS = [
  { id:'mtap', cat:'나사·탭', kw:'하공 밑구멍 하지름 탭드릴 탭 가공', title:'미터 보통나사 탭 기초홀 (mm)', cols:['호칭','피치','절삭탭','전조탭'],
    rows:[['M3','0.5','2.5','2.8'],['M4','0.7','3.3','3.7'],['M5','0.8','4.2','4.65'],['M6','1.0','5.0','5.55'],['M8','1.25','6.8','7.4'],['M10','1.5','8.5','9.3'],['M12','1.75','10.2','11.2'],['M14','2.0','12.0','-'],['M16','2.0','14.0','-'],['M18','2.5','15.5','-'],['M20','2.5','17.5','-'],['M24','3.0','21.0','-']],
    note:'절삭탭 기초홀 = 호칭 - 피치. 전조탭 기초홀은 참고값(재질·제조사별로 ±0.05). 탭 제조사 표가 우선.' },
  { id:'mtapf', cat:'나사·탭', kw:'하공 밑구멍 하지름 탭드릴 탭 가공', title:'미터 가는나사 탭 기초홀 (mm)', cols:['호칭','피치','절삭탭 기초홀'],
    rows:[['M8','1.0','7.0'],['M10','1.0','9.0'],['M10','1.25','8.8'],['M12','1.25','10.8'],['M12','1.5','10.5'],['M14','1.5','12.5'],['M16','1.5','14.5'],['M18','1.5','16.5'],['M20','1.5','18.5'],['M20','2.0','18.0'],['M24','2.0','22.0']],
    note:'기초홀 = 호칭 - 피치.' },
  { id:'pt', cat:'나사·탭', kw:'하공 밑구멍 하지름 탭드릴 탭 가공', title:'파이프탭 PT(R/Rc) 관용 테이퍼 55°', cols:['호칭','산수/인치','바깥지름','기초홀(참고)'],
    rows:[['1/8','28','9.728','8.4'],['1/4','19','13.157','11.2'],['3/8','19','16.662','14.7'],['1/2','14','20.955','18.3'],['3/4','14','26.441','23.6'],['1','11','33.249','29.7'],['1-1/4','11','41.910','38.4'],['1-1/2','11','47.803','44.3'],['2','11','59.614','55.8']],
    note:'기초홀은 제조사/표준에 따라 0.1~0.5 차이가 날 수 있는 참고값입니다. 사용 탭의 권장 기초홀을 확인하세요. 테이퍼 1/16.' },
  { id:'pf', cat:'나사·탭', kw:'하공 밑구멍 하지름 탭드릴 탭 가공', title:'파이프탭 PF(G) 관용 평행 55°', cols:['호칭','산수/인치','바깥지름','기초홀'],
    rows:[['1/8','28','9.728','8.8'],['1/4','19','13.157','11.8'],['3/8','19','16.662','15.25'],['1/2','14','20.955','19.0'],['3/4','14','26.441','24.5'],['1','11','33.249','30.75'],['1-1/4','11','41.910','39.5'],['1-1/2','11','47.803','45.0'],['2','11','59.614','57.0']],
    note:'평행나사(G)는 PT와 탭이 다릅니다. 혼용 금지.' },
  { id:'recoil', cat:'나사·탭', title:'리코일(헬리코일) 미터 보통 - 드릴/인서트', cols:['호칭','피치','드릴(mm)','인서트 길이'],
    rows:[['M3','0.5','3.2','1D~3D'],['M4','0.7','4.2','1D~3D'],['M5','0.8','5.2','1D~3D'],['M6','1.0','6.2','1D~3D'],['M8','1.25','8.4','1D~3D'],['M10','1.5','10.5','1D~3D'],['M12','1.75','12.5','1D~3D'],['M14','2.0','14.5','1D~3D'],['M16','2.0','16.5','1D~3D']],
    note:'리코일 전용 탭으로 가공 후 인서트 삽입, 탭 노치 꺾기. 드릴 깊이는 인서트 길이 + 탭 불완전부(약 1~1.5피치) 이상. 드릴은 참고값, 제품 규격표 확인.' },
  { id:'gcode', cat:'프로그램', title:'FANUC G코드 (머시닝센터)', cols:['코드','기능'],
    rows:[['G00','급속 이송'],['G01','직선 절삭 (F)'],['G02 / G03','원호 CW / CCW (I J K 또는 R)'],['G04','일시정지 (P ms 또는 X 초)'],['G09','정위치 정지'],['G10','데이터 설정 (오프셋/좌표)'],['G15 / G16','극좌표 취소 / 지령'],['G17 / G18 / G19','XY / ZX / YZ 평면'],['G20 / G21','inch / mm'],['G28','기계 원점 복귀 (G91 G28 Z0)'],['G30','제2 원점 복귀 (공구교환점)'],['G40 / G41 / G42','공구경 보정 취소 / 좌 / 우'],['G43 / G44 / G49','공구장 보정 + / - / 취소 (H)'],['G50 / G51','스케일링 취소 / 지령'],['G53','기계 좌표계 선택'],['G54~G59','공작물 좌표계'],['G54.1 P__','추가 공작물 좌표계'],['G61 / G64','정위치 정지 / 절삭 모드'],['G65','매크로 호출'],['G68 / G69','좌표 회전 / 취소'],['G90 / G91','절대 / 증분'],['G92','공작물 좌표계 설정'],['G94 / G95','분당 이송 / 회전당 이송'],['G98 / G99','고정사이클 초기점 / R점 복귀']],
    note:'제어기 옵션/파라미터에 따라 다를 수 있습니다. 기계 매뉴얼 우선.' },
  { id:'canned', cat:'프로그램', title:'FANUC 고정 사이클 (G73~G89)', cols:['코드','용도','형식'],
    rows:[['G73','고속 펙 드릴','G73 X Y Z R Q F'],['G74','역탭(왼나사)','G74 X Y Z R P F'],['G76','정밀 보링(시프트)','G76 X Y Z R Q P F'],['G80','사이클 취소',''],['G81','드릴','G81 X Y Z R F'],['G82','카운터보어(드웰)','G82 X Y Z R P F'],['G83','펙 드릴','G83 X Y Z R Q F'],['G84','탭(정탭)','G84 X Y Z R P F'],['G85','보링(feed 복귀)','G85 X Y Z R F'],['G86','보링(정지 후 복귀)','G86 X Y Z R P F'],['G87','백 보링','G87 X Y Z R Q P F'],['G89','보링(드웰)','G89 X Y Z R P F']],
    note:'R=R점, Q=절입량/시프트량, P=드웰. 리지드탭: M29 S__; G84 ... F = S x 피치 (예: S500, P1.5 → F750). G98/G99로 복귀 위치 선택.' },
  { id:'mcode', cat:'프로그램', title:'FANUC M코드 (일반)', cols:['코드','기능'],
    rows:[['M00','프로그램 정지'],['M01','선택적 정지'],['M02','프로그램 종료'],['M03 / M04','주축 정회전 / 역회전'],['M05','주축 정지'],['M06','공구 교환'],['M08 / M09','절삭유 ON / OFF'],['M19','주축 오리엔테이션'],['M29','리지드 탭 모드'],['M30','종료 + 리셋(처음으로)'],['M98 P__ L__','서브프로그램 호출'],['M99','서브프로그램 복귀']],
    note:'M코드는 기계 제작사마다 다른 부분이 많습니다(M07, 칩 컨베이어, 에어블로우 등). 기계 매뉴얼 확인.' },
  { id:'fitcalc', cat:'공차·끼워맞춤', title:'ISO 끼워맞춤 공차 계산기 (구멍기준)', calc:true, kw:'iso 끼워맞춤 h7 g6 h6 f7 k6 m6 n6 p6 공차 틈새 억지 편차',
    note:'ISO 286 기준, 공칭 1~250mm. 범위 경계는 \'초과~이하\'(예: 30 → 18~30 구간). 단위 µm. 중요 부품은 규격서로 재확인하세요.' },
  { id:'fits', cat:'공차·끼워맞춤', title:'자주 쓰는 구멍기준 끼워맞춤', cols:['끼워맞춤','종류','용도'],
    rows:[['H7/f7','틈새(헐거움)','회전 베어링부, 윤활 슬라이딩'],['H7/g6','틈새(좁음)','정밀 슬라이딩, 위치결정 핀 이동'],['H7/h6','틈새(최소 0)','위치결정, 분해 쉬운 조립'],['H7/k6','중간','베어링 내륜, 키·기어 정밀 위치'],['H7/m6','중간(약한 억지)','자주 분해하지 않는 위치결정'],['H7/n6','억지(약)','가볍게 압입, 핀 고정'],['H7/p6','억지','압입, 영구 조립']],
    note:'일반적인 용도 예시입니다. 하중·재질·온도에 따라 달라집니다.' },
  { id:'ra', cat:'표면', title:'표면거칠기 Ra 값 (ISO N등급)', cols:['N등급','Ra (µm)'],
    rows:[['N12','50'],['N11','25'],['N10','12.5'],['N9','6.3'],['N8','3.2'],['N7','1.6'],['N6','0.8'],['N5','0.4'],['N4','0.2'],['N3','0.1'],['N2','0.05'],['N1','0.025']],
    note:'Ra = 중심선 평균 거칠기. Rz(최대높이)는 보통 Ra의 4~7배 정도로 보지만 가공 방법마다 달라 환산은 참고용입니다.' },
  { id:'gdt', cat:'공차·끼워맞춤', title:'GD&T 기하공차 기호', cols:['기호','명칭','분류','데이텀'],
    rows:[['⏤','진직도 (Straightness)','모양','없음'],['⏥','평면도 (Flatness)','모양','없음'],['○','진원도 (Circularity)','모양','없음'],['⌭','원통도 (Cylindricity)','모양','없음'],['⌒','선의 윤곽도 (Profile of a line)','윤곽','선택'],['⌓','면의 윤곽도 (Profile of a surface)','윤곽','선택'],['∥','평행도 (Parallelism)','자세','필요'],['⟂','직각도 (Perpendicularity)','자세','필요'],['∠','경사도 (Angularity)','자세','필요'],['⌖','위치도 (Position)','위치','필요'],['◎','동축도/동심도 (Concentricity)','위치','필요'],['⌯','대칭도 (Symmetry)','위치','필요'],['↗','원주 흔들림 (Circular runout)','흔들림','필요'],['⌰','온 흔들림 (Total runout)','흔들림','필요']],
    note:'기호가 안 보이는 기기에서는 명칭을 참고하세요.' },
  { id:'gdtm', cat:'공차·끼워맞춤', title:'GD&T 보조 기호', cols:['기호','의미'],
    rows:[['Ⓜ','최대실체조건 (MMC)'],['Ⓛ','최소실체조건 (LMC)'],['Ⓟ','돌출공차역'],['Ⓕ','자유상태'],['⌀','지름 공차역'],['A, B, C','데이텀(기준면/기준축)']],
    note:'MMC(Ⓜ): 구멍은 최소지름, 축은 최대지름 상태. 치수가 벗어나면 그만큼 기하공차 보너스가 생김.' },
  { id:'brg', cat:'기계요소', kw:'베어링 bearing 6000 6200 6300 608 미니어처', title:'깊은 홈 볼베어링 6000계열 (내경×외경×폭 mm)', cols:['번호','내경','외경','폭'],
    rows:[['6000','10','26','8'],['6001','12','28','8'],['6002','15','32','9'],['6003','17','35','10'],['6004','20','42','12'],['6005','25','47','12'],['6006','30','55','13'],['6007','35','62','14'],['6008','40','68','15'],['6009','45','75','16'],['6010','50','80','16']],
    note:'번호 뒤 두 자리 ×5 = 내경(04 이상). 00=10, 01=12, 02=15, 03=17. ZZ=금속실드, 2RS/DDU=고무실.' },
  { id:'brg2', cat:'기계요소', kw:'베어링 bearing', title:'깊은 홈 볼베어링 6200계열 (내경×외경×폭 mm)', cols:['번호','내경','외경','폭'],
    rows:[['6200','10','30','9'],['6201','12','32','10'],['6202','15','35','11'],['6203','17','40','12'],['6204','20','47','14'],['6205','25','52','15'],['6206','30','62','16'],['6207','35','72','17'],['6208','40','80','18'],['6209','45','85','19'],['6210','50','90','20']] },
  { id:'brg3', cat:'기계요소', kw:'베어링 bearing', title:'깊은 홈 볼베어링 6300계열 (내경×외경×폭 mm)', cols:['번호','내경','외경','폭'],
    rows:[['6300','10','35','11'],['6301','12','37','12'],['6302','15','42','13'],['6303','17','47','14'],['6304','20','52','15'],['6305','25','62','17'],['6306','30','72','19'],['6307','35','80','21'],['6308','40','90','23'],['6309','45','100','25'],['6310','50','110','27']] },
  { id:'brgm', cat:'기계요소', kw:'베어링 bearing 미니어처 소형 608 내경 작은 681 691 602 623', title:'소형 볼베어링 내경 1~9mm (내경×외경×폭 mm)', cols:['번호','내경','외경','폭'],
    rows:[['681','1','3','1'],['691','1.5','4','1.2'],['682','2','5','1.5'],['692','2','6','2.3'],['602','2','7','2.8'],['683','3','7','2'],['693','3','8','3'],['603','3','9','3'],['623','3','10','4'],['684','4','9','2.5'],['694','4','11','4'],['604','4','12','4'],['624','4','13','5'],['685','5','11','3'],['695','5','13','4'],['605','5','14','5'],['625','5','16','5'],['686','6','13','3.5'],['696','6','15','5'],['606','6','17','6'],['626','6','19','6'],['687','7','14','3.5'],['697','7','17','5'],['607','7','19','6'],['627','7','22','7'],['688','8','16','4'],['698','8','19','6'],['608','8','22','7'],['628','8','24','8'],['689','9','17','4'],['699','9','20','6'],['609','9','24','7'],['629','9','26','8']],
    note:'내경 순 정렬. 68x, 69x, 60x, 62x 계열 순서로 외경이 커집니다. 뒤에 ZZ(금속실드), 2RS(고무실), F(플랜지)가 붙을 수 있습니다.' },
  { id:'cring', cat:'기계요소', kw:'스냅링 c형 축용 snap ring din471', title:'스냅링 C형 축용 (DIN 471 기준) mm', cols:['축 지름','홈 지름','링 두께'],
    rows:[['8','7.6','0.8'],['10','9.6','1.0'],['12','11.5','1.0'],['15','14.3','1.0'],['16','15.2','1.0'],['17','16.2','1.0'],['20','19.0','1.2'],['25','23.9','1.2'],['30','28.6','1.5'],['35','33.0','1.5'],['40','37.5','1.75'],['45','42.5','1.75'],['50','47.0','2.0']],
    note:'DIN 471 기준 참고값입니다. KS/JIS 링은 치수가 조금 다를 수 있어 사용 링의 규격표를 확인하세요. 홈 폭은 링 두께 + 0.1 정도.' },
  { id:'iring', cat:'기계요소', kw:'스냅링 c형 구멍용 snap ring din472', title:'스냅링 C형 구멍용 (DIN 472 기준) mm', cols:['구멍 지름','홈 지름','링 두께'],
    rows:[['10','10.8','1.0'],['12','13.0','1.0'],['15','16.2','1.0'],['16','17.3','1.0'],['17','18.3','1.0'],['20','21.5','1.0'],['25','26.9','1.2'],['30','32.1','1.2'],['35','37.8','1.5'],['40','43.5','1.75'],['50','54.2','2.0']],
    note:'DIN 472 기준 참고값입니다. 규격표로 확인하세요.' },
  { id:'ering', cat:'기계요소', kw:'스냅링 e형 e링 snap ring din6799', title:'E형 스냅링 (DIN 6799 기준) mm', cols:['링 호칭(홈 지름)','적용 축 지름'],
    rows:[['1.2','1.5~2'],['1.5','2~2.5'],['1.9','2.5~3.2'],['2.3','3~4'],['3.2','4~5'],['4','5~7'],['5','6~8'],['6','7~9'],['7','8~11'],['8','9~12'],['9','10~14'],['10','11~15'],['12','13~19'],['15','16~24'],['19','20~31'],['24','25~38']],
    note:'E링은 호칭 = 홈 지름입니다. 참고값, 규격표로 확인하세요.' }

];
SECTIONS.push({ id:'ofind', cat:'오링', calc:'o', kw:'오링 o-ring oring 찾기 내경 측정 가까운', title:'오링 찾기 (내경으로 검색)', note:'측정한 내경에 가장 가까운 오링 6개를 보여줍니다. 굵기를 고르면 그 굵기만 찾습니다. 차이가 작을수록 가깝습니다.' });
if (typeof ORING_SECTIONS !== 'undefined') SECTIONS.push(...ORING_SECTIONS);


const f3 = n => isFinite(n) ? String(Number(n.toFixed(3))) : '-';
const MAT = { '알루미늄(A6061 등)':[250,400,.010,.020], '탄소강(S45C)':[100,160,.003,.005], '합금강(SCM440 조질)':[80,130,.0025,.0045], '스테인리스(STS304)':[60,100,.0025,.004], '주철(FC250)':[100,160,.004,.007], '황동·구리':[150,250,.005,.010], '티타늄 합금':[40,70,.002,.003] };
const DEN = { '탄소강·합금강(S45C, SCM440)':7.85, 'SS400':7.85, '금형강 STD11':7.70, '금형강 STD61':7.80, '스테인리스 STS304':7.93, '스테인리스 STS316':7.98, '스테인리스 STS430':7.70, '알루미늄 6061':2.70, '알루미늄 5052':2.68, '알루미늄 7075':2.81, '회주철(FC250)':7.20, '황동':8.50, '구리':8.96, '티타늄 합금':4.43, '아세탈(POM)':1.41, 'PEEK':1.31, '테프론(PTFE)':2.15, '아크릴(PMMA)':1.19, 'MC나일론':1.15 };
function solveTri(s, A) {
  const r = Math.PI / 180, deg = x => x / r, idx = [0, 1, 2], ks = idx.filter(i => s[i] != null), ka = idx.filter(i => A[i] != null);
  if (ks.length === 3) {
    if (s[0] + s[1] <= s[2] || s[0] + s[2] <= s[1] || s[1] + s[2] <= s[0]) return [];
    return [[s, idx.map(i => { const j = (i + 1) % 3, k = (i + 2) % 3; return deg(Math.acos((s[j] ** 2 + s[k] ** 2 - s[i] ** 2) / (2 * s[j] * s[k]))); })]];
  }
  if (ks.length === 1 && ka.length === 2) {
    const t = 180 - A[ka[0]] - A[ka[1]]; if (t <= 0) return [];
    const AA = A.slice(); AA[idx.find(i => A[i] == null)] = t; const f = s[ks[0]] / Math.sin(AA[ks[0]] * r);
    return [[idx.map(i => f * Math.sin(AA[i] * r)), AA]];
  }
  if (ks.length === 2 && ka.length === 1) {
    const i = ka[0], miss = idx.find(j => s[j] == null);
    if (i === miss) { const S = s.slice(); S[i] = Math.sqrt(s[ks[0]] ** 2 + s[ks[1]] ** 2 - 2 * s[ks[0]] * s[ks[1]] * Math.cos(A[i] * r)); return solveTri(S, [null, null, null]); }
    const o = ks.find(j => j !== i), so = s[o] * Math.sin(A[i] * r) / s[i]; if (so > 1 + 1e-12) return [];
    const c = [deg(Math.asin(Math.min(so, 1)))]; if (Math.abs(180 - c[0] - c[0]) > 1e-9) c.push(180 - c[0]);
    const res = [], third = idx.find(j => j !== i && j !== o), f = s[i] / Math.sin(A[i] * r);
    c.forEach(Ao => { const t = 180 - A[i] - Ao; if (t <= 1e-9) return; const AA = [null, null, null], S = s.slice(); AA[i] = A[i]; AA[o] = Ao; AA[third] = t; S[third] = f * Math.sin(t * r); res.push([S, AA]); });
    return res;
  }
  return null;
}
function trigSolve(v) {
  const g = q => q > 0 ? q : null, r = Math.PI / 180; let x = g(v.X), y = g(v.Y), l = g(v.L), a = g(v.A);
  if ([x, y, l, a].filter(q => q != null).length < 2) return { msg: '두 값을 입력하세요. 나머지는 자동으로 계산됩니다.' };
  if (a != null && a >= 90) return { msg: '각도는 90°보다 작아야 합니다.' };
  if (x != null && y != null) { l = Math.hypot(x, y); a = Math.atan2(y, x) / r; }
  else if (x != null && l != null) { if (l <= x) return { msg: '빗변 L은 X보다 커야 합니다.' }; y = Math.sqrt(l * l - x * x); a = Math.acos(x / l) / r; }
  else if (y != null && l != null) { if (l <= y) return { msg: '빗변 L은 Y보다 커야 합니다.' }; x = Math.sqrt(l * l - y * y); a = Math.asin(y / l) / r; }
  else if (x != null) { y = x * Math.tan(a * r); l = x / Math.cos(a * r); }
  else if (y != null) { x = y / Math.tan(a * r); l = y / Math.sin(a * r); }
  else { x = l * Math.cos(a * r); y = l * Math.sin(a * r); }
  return { X: x, Y: y, L: l, A: a };
}
function genSolve(v) {
  const g = q => q > 0 ? q : null, s = [v.a, v.b, v.c].map(g), A = [v.A, v.B, v.C].map(g);
  if (A.some(q => q != null && q >= 180)) return { msg: '각은 180°보다 작아야 합니다.' };
  if (s.filter(q => q != null).length + A.filter(q => q != null).length < 3) return { msg: '변·각 3개를 입력하세요. 나머지는 자동으로 계산됩니다.' };
  if (s.every(q => q == null)) return { msg: '변이 하나 이상 필요합니다.' };
  const sol = solveTri(s, A); if (!sol || !sol.length) return { msg: '이 값으로는 삼각형이 만들어지지 않습니다.' };
  return { sol };
}
const TOOLS = [
 { id:'t_cut', cat:'계산', title:'추천 절삭조건 (엔드밀)', kw:'절삭조건 추천 회전수 이송 vc fz 엔드밀 s f', fields:[['m','소재','탄소강(S45C)',Object.keys(MAT)],['t','공구','초경',['초경','HSS']],['D','공구 지름 (mm)',10],['Z','날 수',4]],
   run:v => { const [a,b,c,d] = MAT[v.m], k = v.t === 'HSS' ? .3 : 1, fk = v.t === 'HSS' ? .8 : 1, n = x => 1000 * x * k / (Math.PI * v.D), vm = (a + b) / 2, fz = (c + d) / 2 * v.D * fk, S = n(vm);
     return `<table><tr><th>항목</th><th>범위/값</th></tr><tr><td>절삭속도 Vc</td><td>${f3(a * k)}~${f3(b * k)} m/min</td></tr><tr><td>회전수 S</td><td>${Math.round(n(a))}~${Math.round(n(b))} rpm</td></tr><tr><td>날당 이송 fz</td><td>${f3(c * v.D * fk)}~${f3(d * v.D * fk)} mm/tooth</td></tr><tr><td><b>추천(중간값)</b></td><td><b>S${Math.round(S)} F${Math.round(S * fz * v.Z)}</b></td></tr></table>`; },
   note:'측면 가공 기준 시작값입니다. 공구 돌출, 가공 깊이, 기계 강성에 따라 낮춰서 시작하고 카탈로그 값이 우선입니다.' },
 { id:'t_cusp', cat:'계산', title:'볼엔드밀 커습 높이', kw:'볼엔드밀 커습 잔재 피치 스텝오버 cusp', fields:[['D','볼 지름 (mm)',10],['p','피치 (mm)',0.5],['h','목표 커습 (mm, 선택)',0.005]],
   run:v => { const R = v.D / 2, c = R - Math.sqrt(Math.max(R * R - v.p * v.p / 4, 0)), p = 2 * Math.sqrt(Math.max(2 * R * v.h - v.h * v.h, 0)); return `피치 ${f3(v.p)} → 커습 <b>${(c * 1000).toFixed(1)} µm</b><br>목표 ${f3(v.h * 1000)} µm → 피치 <b>${f3(p)} mm</b>`; }, note:'평면 위 볼엔드밀 이론값입니다. 경사면은 실제 잔재가 더 큽니다.' },
 { id:'t_pcd', cat:'계산', title:'볼트홀 서클(PCD) 좌표', kw:'pcd 볼트홀 원주 좌표 구멍 피치원', fields:[['N','구멍 수',6],['R','PCD (mm)',60],['a','시작각 (°)',0],['x','중심 X',0],['y','중심 Y',0]],
   run:v => { const n = Math.min(Math.max(Math.round(v.N), 1), 36); let r = ''; for (let i = 0; i < n; i++) { const t = (v.a + 360 * i / n) * Math.PI / 180; r += `<tr><td>${i + 1}</td><td>${(v.x + v.R / 2 * Math.cos(t)).toFixed(3)}</td><td>${(v.y + v.R / 2 * Math.sin(t)).toFixed(3)}</td></tr>`; } return `<table><tr><th>#</th><th>X</th><th>Y</th></tr>${r}</table>`; }, note:'PCD는 지름입니다. 각도는 X+ 방향 기준 반시계, 최대 36개.' },
 { id:'t_taper', cat:'계산', title:'테이퍼 계산', kw:'테이퍼 각도 반각 테이퍼비 taper', fields:[['D','큰 지름 D (mm)',30],['d','작은 지름 d (mm)',20],['L','길이 L (mm)',50]],
   run:v => { const h = Math.atan((v.D - v.d) / 2 / v.L) * 180 / Math.PI; return `테이퍼율 <b>${f3((v.D - v.d) / v.L)}</b> (1:${f3(v.L / (v.D - v.d))})<br>반각 <b>${f3(h)}°</b> / 전각 ${f3(h * 2)}°`; } },
 { id:'t_sine', cat:'계산', title:'사인바 높이', kw:'사인바 sine bar 각도 높이 게이지블록', fields:[['L','사인바 길이 (mm)',100],['a','각도 (°)',15],['H','높이 (mm, 각도 역산용)',25.88]],
   run:v => `${f3(v.a)}° → 높이 <b>${f3(v.L * Math.sin(v.a * Math.PI / 180))} mm</b><br>높이 ${f3(v.H)} → 각도 <b>${f3(Math.asin(Math.min(v.H / v.L, 1)) * 180 / Math.PI)}°</b>` },
 { id:'t_wt', cat:'계산', title:'소재 중량 계산 (봉·판·파이프)', kw:'중량 무게 비중 소재 봉 판 파이프 kg weight', fields:[['s','형상','환봉',['환봉','각재·판재','파이프']],['m','재질','탄소강·합금강(S45C, SCM440)',Object.keys(DEN)],['A','지름 또는 가로 (mm)',50],['B','파이프 두께 또는 세로 (mm)',10],['L','길이 (mm)',100],['n','수량',1],['r','비중 직접 입력 (선택)','']],
   run:v => { const rho = v.r > 0 ? v.r : DEN[v.m]; let V;
     if (v.s === '환봉') V = Math.PI / 4 * v.A * v.A * v.L;
     else if (v.s === '파이프') { if (v.B * 2 >= v.A) return '<div class="nt">파이프 두께는 외경의 절반보다 작아야 합니다.</div>'; V = Math.PI * v.B * (v.A - v.B) * v.L; }
     else V = v.A * v.B * v.L;
     const w = V * rho / 1e6, n = v.n > 0 ? v.n : 1;
     return `<table><tr><th>항목</th><th>값</th></tr><tr><td>비중</td><td>${f3(rho)}</td></tr><tr><td>부피</td><td>${f3(V / 1000)} cm³</td></tr><tr><td>1개 중량</td><td><b>${f3(w)} kg</b></td></tr><tr><td>${f3(n)}개 합계</td><td><b>${f3(w * n)} kg</b></td></tr></table>`; },
   note:'이론 중량입니다. 환봉은 지름, 각재·판재는 가로×세로×길이, 파이프는 외경과 두께를 입력하세요. 실제 소재는 치수 공차 때문에 약간 다릅니다. PEEK는 무충진 기준이며 유리·카본 충진재는 비중이 더 크니 직접 입력하세요.' },
 { id:'t_trig', cat:'계산', title:'직각삼각형 (그림에 입력)', dia:'right', lim:2, kw:'삼각함수 삼각형 직각삼각형 sin cos tan 각도 빗변 x y l angle 그림', fields:[['X','X',30],['Y','Y',40],['L','L',''],['A','θ°','']],
   ph:v => { const r = trigSolve(v); return r.msg ? null : r; },
   run:v => { const r = trigSolve(v); if (r.msg) return `<div class="nt">${r.msg}</div>`;
     return `<table><tr><th>항목</th><th>값</th></tr><tr><td>X (밑변)</td><td><b>${f3(r.X)}</b></td></tr><tr><td>Y (높이)</td><td><b>${f3(r.Y)}</b></td></tr><tr><td>L (빗변)</td><td><b>${f3(r.L)}</b></td></tr><tr><td>각도 θ (밑변과 빗변 사이)</td><td><b>${f3(r.A)}°</b></td></tr><tr><td>여각 (90° − θ)</td><td>${f3(90 - r.A)}°</td></tr><tr><td>기울기 Y/X</td><td>${f3(r.Y / r.X)}</td></tr></table>`; },
   note:'그림의 칸 중 아는 값 2개를 입력하세요. 나머지는 칸 안에 회색 숫자로 자동 계산됩니다. 각도 θ는 밑변 X와 빗변 L 사이의 각(도)입니다.' },
 { id:'t_tri', cat:'계산', title:'일반 삼각형 (그림에 입력)', dia:'gen', lim:3, kw:'삼각형 일반삼각형 사인법칙 코사인법칙 변 각 면적 triangle 그림', fields:[['a','a',3],['b','b',4],['c','c',5],['A','A°',''],['B','B°',''],['C','C°','']],
   ph:v => { const r = genSolve(v); if (r.msg) return null; const [S, an] = r.sol[0]; return { a:S[0], b:S[1], c:S[2], A:an[0], B:an[1], C:an[2] }; },
   run:v => { const r = genSolve(v); if (r.msg) return `<div class="nt">${r.msg}</div>`; const sol = r.sol;
     return sol.map((p, n) => { const [S, an] = p, area = S[1] * S[2] * Math.sin(an[0] * Math.PI / 180) / 2;
       return `${sol.length > 1 ? `<div class="nt"><b>해 ${n + 1}</b> (두 개의 삼각형이 가능한 경우)</div>` : ''}<table><tr><th>변</th><th>길이</th><th>각</th><th>크기</th></tr>${['a', 'b', 'c'].map((nm, i) => `<tr><td>${nm}</td><td><b>${f3(S[i])}</b></td><td>${'ABC'[i]}</td><td><b>${f3(an[i])}°</b></td></tr>`).join('')}<tr><td>둘레</td><td>${f3(S[0] + S[1] + S[2])}</td><td>면적</td><td>${f3(area)}</td></tr></table>`; }).join(''); },
   note:'변 a, b, c는 각 A, B, C의 맞은편 변입니다. 변·각 3개(변 1개 이상)를 입력하면 나머지는 회색 숫자로 자동 계산됩니다. 4번째 값을 넣으면 가장 오래된 값이 지워집니다. 변 2개와 맞은편 각 1개(SSA)면 해가 2개일 수 있습니다.' }
];
SECTIONS.push(...JSON.parse("[{\"id\":\"cap\",\"cat\":\"나사·탭\",\"title\":\"캡스크류(육각홀 볼트) 머리 치수·카운터보어 (mm)\",\"cols\":[\"호칭\",\"머리 Ø\",\"머리 높이\",\"렌치\",\"통과 구멍\",\"C'bore Ø\",\"C'bore 깊이\"],\"rows\":[[\"M3\",\"5.5\",\"3\",\"2.5\",\"3.4\",\"6.5\",\"3.4\"],[\"M4\",\"7\",\"4\",\"3\",\"4.5\",\"8\",\"4.4\"],[\"M5\",\"8.5\",\"5\",\"4\",\"5.5\",\"10\",\"5.4\"],[\"M6\",\"10\",\"6\",\"5\",\"6.6\",\"11\",\"6.5\"],[\"M8\",\"13\",\"8\",\"6\",\"9\",\"15\",\"8.6\"],[\"M10\",\"16\",\"10\",\"8\",\"11\",\"18\",\"10.8\"],[\"M12\",\"18\",\"12\",\"10\",\"13.5\",\"20\",\"13\"],[\"M14\",\"21\",\"14\",\"12\",\"15.5\",\"24\",\"15\"],[\"M16\",\"24\",\"16\",\"14\",\"17.5\",\"26\",\"17.5\"],[\"M20\",\"30\",\"20\",\"17\",\"22\",\"33\",\"21.5\"],[\"M24\",\"36\",\"24\",\"19\",\"26\",\"40\",\"25.5\"]],\"kw\":\"캡스크류 socket 육각홀 볼트 카운터보어 cbore shcs 렌치\",\"note\":\"머리 치수는 ISO 4762, 통과 구멍은 ISO 273 중급. 카운터보어는 일반적으로 쓰는 참고값(업체별 차이)이며 깊이는 머리 높이 + 여유입니다.\"},{\"id\":\"key\",\"cat\":\"기계요소\",\"title\":\"평행키와 키홈 (ISO/KS, mm)\",\"cols\":[\"축 지름\",\"키 b×h\",\"축 홈 깊이 t1\",\"허브 홈 깊이 t2\"],\"rows\":[[\"6~8\",\"2×2\",\"1.2\",\"1.0\"],[\"8~10\",\"3×3\",\"1.8\",\"1.4\"],[\"10~12\",\"4×4\",\"2.5\",\"1.8\"],[\"12~17\",\"5×5\",\"3.0\",\"2.3\"],[\"17~22\",\"6×6\",\"3.5\",\"2.8\"],[\"22~30\",\"8×7\",\"4.0\",\"3.3\"],[\"30~38\",\"10×8\",\"5.0\",\"3.3\"],[\"38~44\",\"12×8\",\"5.0\",\"3.3\"],[\"44~50\",\"14×9\",\"5.5\",\"3.8\"],[\"50~58\",\"16×10\",\"6.0\",\"4.3\"],[\"58~65\",\"18×11\",\"7.0\",\"4.4\"],[\"65~75\",\"20×12\",\"7.5\",\"4.9\"],[\"75~85\",\"22×14\",\"9.0\",\"5.4\"],[\"85~95\",\"25×14\",\"9.0\",\"5.4\"],[\"95~110\",\"28×16\",\"10.0\",\"6.4\"]],\"kw\":\"키 키홈 평행키 key\",\"note\":\"축 지름 구간은 초과~이하. 참고값이며 규격서로 확인하세요.\"},{\"id\":\"pin\",\"cat\":\"기계요소\",\"title\":\"평행핀(다월핀) 공차: 핀 m6 / 구멍 H7 (mm)\",\"cols\":[\"핀 호칭\",\"핀 m6\",\"구멍 H7\"],\"rows\":[[\"2\",\"+0.008 / +0.002\",\"+0.010 / 0\"],[\"3\",\"+0.008 / +0.002\",\"+0.010 / 0\"],[\"4\",\"+0.012 / +0.004\",\"+0.012 / 0\"],[\"5\",\"+0.012 / +0.004\",\"+0.012 / 0\"],[\"6\",\"+0.012 / +0.004\",\"+0.012 / 0\"],[\"8\",\"+0.015 / +0.006\",\"+0.015 / 0\"],[\"10\",\"+0.015 / +0.006\",\"+0.015 / 0\"],[\"12\",\"+0.018 / +0.007\",\"+0.018 / 0\"],[\"16\",\"+0.018 / +0.007\",\"+0.018 / 0\"],[\"20\",\"+0.021 / +0.008\",\"+0.021 / 0\"]],\"kw\":\"평행핀 다월핀 dowel pin 핀\",\"note\":\"ISO 286 기준 계산값. 압입이 필요하면 H7/n6 등으로 바꾸세요.\"},{\"id\":\"unc\",\"cat\":\"나사·탭\",\"title\":\"인치 나사(UNC/UNF) 탭 기초홀\",\"cols\":[\"호칭\",\"기초홀 드릴\",\"mm\"],\"rows\":[[\"#4-40 UNC\",\"#43\",\"2.26\"],[\"#6-32 UNC\",\"#36\",\"2.71\"],[\"#8-32 UNC\",\"#29\",\"3.45\"],[\"#10-24 UNC\",\"#25\",\"3.80\"],[\"#10-32 UNF\",\"#21\",\"4.04\"],[\"1/4-20 UNC\",\"#7\",\"5.11\"],[\"1/4-28 UNF\",\"#3\",\"5.41\"],[\"5/16-18 UNC\",\"F\",\"6.53\"],[\"5/16-24 UNF\",\"I\",\"6.91\"],[\"3/8-16 UNC\",\"5/16\\\"\",\"7.94\"],[\"3/8-24 UNF\",\"Q\",\"8.43\"],[\"7/16-14 UNC\",\"U\",\"9.35\"],[\"7/16-20 UNF\",\"25/64\\\"\",\"9.92\"],[\"1/2-13 UNC\",\"27/64\\\"\",\"10.72\"],[\"1/2-20 UNF\",\"29/64\\\"\",\"11.51\"],[\"9/16-12 UNC\",\"31/64\\\"\",\"12.30\"],[\"5/8-11 UNC\",\"17/32\\\"\",\"13.49\"],[\"3/4-10 UNC\",\"21/32\\\"\",\"16.67\"],[\"7/8-9 UNC\",\"49/64\\\"\",\"19.45\"],[\"1\\\"-8 UNC\",\"7/8\\\"\",\"22.22\"]],\"kw\":\"인치 나사 unc unf 기초홀 탭 하공 번호 드릴\",\"note\":\"수입 설비용 표준 기초홀(약 75% 나사산)입니다.\"},{\"id\":\"rm\",\"cat\":\"나사·탭\",\"title\":\"리머(H7) 기초홀 드릴 (mm)\",\"cols\":[\"리머 지름\",\"기초홀 드릴\",\"가공 여유\"],\"rows\":[[\"3\",\"2.8\",\"0.2\"],[\"4\",\"3.8\",\"0.2\"],[\"5\",\"4.8\",\"0.2\"],[\"6\",\"5.8\",\"0.2\"],[\"8\",\"7.8\",\"0.2\"],[\"10\",\"9.8\",\"0.2\"],[\"12\",\"11.8\",\"0.2\"],[\"14\",\"13.8\",\"0.2\"],[\"16\",\"15.8\",\"0.2\"],[\"20\",\"19.7\",\"0.3\"]],\"kw\":\"리머 리밍 기초홀 하공\",\"note\":\"일반 여유값입니다. 20mm 이상이나 정밀 위치는 보링 후 리밍을 권장합니다.\"},{\"id\":\"fr\",\"cat\":\"재료·기타\",\"title\":\"분수 인치 드릴 → mm\",\"cols\":[\"인치\",\"mm\",\"소수 인치\"],\"rows\":[[\"1/16\\\"\",\"1.587\",\"0.0625\"],[\"5/64\\\"\",\"1.984\",\"0.0781\"],[\"3/32\\\"\",\"2.381\",\"0.0938\"],[\"7/64\\\"\",\"2.778\",\"0.1094\"],[\"1/8\\\"\",\"3.175\",\"0.1250\"],[\"9/64\\\"\",\"3.572\",\"0.1406\"],[\"5/32\\\"\",\"3.969\",\"0.1562\"],[\"11/64\\\"\",\"4.366\",\"0.1719\"],[\"3/16\\\"\",\"4.762\",\"0.1875\"],[\"13/64\\\"\",\"5.159\",\"0.2031\"],[\"7/32\\\"\",\"5.556\",\"0.2188\"],[\"15/64\\\"\",\"5.953\",\"0.2344\"],[\"1/4\\\"\",\"6.350\",\"0.2500\"],[\"17/64\\\"\",\"6.747\",\"0.2656\"],[\"9/32\\\"\",\"7.144\",\"0.2812\"],[\"19/64\\\"\",\"7.541\",\"0.2969\"],[\"5/16\\\"\",\"7.938\",\"0.3125\"],[\"21/64\\\"\",\"8.334\",\"0.3281\"],[\"11/32\\\"\",\"8.731\",\"0.3438\"],[\"23/64\\\"\",\"9.128\",\"0.3594\"],[\"3/8\\\"\",\"9.525\",\"0.3750\"],[\"25/64\\\"\",\"9.922\",\"0.3906\"],[\"13/32\\\"\",\"10.319\",\"0.4062\"],[\"27/64\\\"\",\"10.716\",\"0.4219\"],[\"7/16\\\"\",\"11.112\",\"0.4375\"],[\"29/64\\\"\",\"11.509\",\"0.4531\"],[\"15/32\\\"\",\"11.906\",\"0.4688\"],[\"31/64\\\"\",\"12.303\",\"0.4844\"],[\"1/2\\\"\",\"12.700\",\"0.5000\"]],\"kw\":\"분수 인치 드릴 환산 1/16 인치 mm\",\"note\":\"\"},{\"id\":\"mat\",\"cat\":\"재료·기타\",\"title\":\"재질 대응표와 비중\",\"cols\":[\"재질\",\"KS/JIS\",\"AISI·ASTM\",\"DIN/EN\",\"비중\"],\"rows\":[[\"탄소강 S45C\",\"SM45C / S45C\",\"1045\",\"C45 (1.0503)\",\"7.85\"],[\"탄소강 S55C\",\"SM55C / S55C\",\"1055\",\"C55\",\"7.85\"],[\"일반구조용강\",\"SS400\",\"A36 (근사)\",\"S235JR (근사)\",\"7.85\"],[\"크롬몰리브덴강\",\"SCM440\",\"4140\",\"42CrMo4 (1.7225)\",\"7.85\"],[\"니켈크롬몰리강\",\"SNCM439\",\"4340 (근사)\",\"34CrNiMo6\",\"7.85\"],[\"냉간금형강\",\"STD11 (SKD11)\",\"D2\",\"X153CrMoV12 (1.2379)\",\"7.70\"],[\"열간금형강\",\"STD61 (SKD61)\",\"H13\",\"X40CrMoV5-1 (1.2344)\",\"7.80\"],[\"스테인리스 304\",\"STS304 (SUS304)\",\"304\",\"X5CrNi18-10 (1.4301)\",\"7.93\"],[\"스테인리스 316\",\"STS316 (SUS316)\",\"316\",\"X5CrNiMo17-12-2 (1.4401)\",\"7.98\"],[\"스테인리스 303\",\"STS303\",\"303\",\"X8CrNiS18-9 (1.4305)\",\"7.93\"],[\"스테인리스 430\",\"STS430\",\"430\",\"X6Cr17 (1.4016)\",\"7.70\"],[\"알루미늄 6061\",\"A6061\",\"6061\",\"EN AW-6061\",\"2.70\"],[\"알루미늄 5052\",\"A5052\",\"5052\",\"EN AW-5052\",\"2.68\"],[\"알루미늄 7075\",\"A7075\",\"7075\",\"EN AW-7075\",\"2.81\"],[\"회주철\",\"GC250 (FC250)\",\"Class 35 (근사)\",\"EN-GJL-250\",\"7.20\"],[\"황동(쾌삭)\",\"C3604\",\"C36000\",\"CuZn39Pb3\",\"8.50\"],[\"티타늄 합금\",\"-\",\"Ti-6Al-4V (Gr.5)\",\"3.7165\",\"4.43\"]],\"kw\":\"재질 대응 비중 sm45c sus304 scm440 skd11 알루미늄 스테인리스 aisi din\",\"note\":\"대응 관계는 근사입니다. 성분과 열처리 조건은 밀시트로 확인하세요.\"},{\"id\":\"hrd\",\"cat\":\"재료·기타\",\"title\":\"경도 환산 (강, 근사)\",\"cols\":[\"HRC\",\"HV\",\"HB\"],\"rows\":[[\"20\",\"238\",\"226\"],[\"25\",\"266\",\"253\"],[\"30\",\"302\",\"286\"],[\"35\",\"345\",\"327\"],[\"40\",\"392\",\"371\"],[\"45\",\"446\",\"421\"],[\"50\",\"513\",\"481\"],[\"55\",\"595\",\"-\"],[\"60\",\"697\",\"-\"]],\"kw\":\"경도 환산 hrc hv hb 로크웰 비커스 브리넬\",\"note\":\"ASTM E140 계열 근사 환산입니다. 정밀 판정에는 쓰지 마세요.\"}]"), ...TOOLS);
SECTIONS.push({ id:'hist', cat:'앱 정보', title:'버전 / 변경 이력 (현재 v' + GUIDE_VERSION + ')', kw:'버전 변경 이력 history 업데이트', cols:['버전','날짜','내용'], rows:CHANGELOG.map(c => ['v' + c[0], c[1], c[2]]) });
SECTIONS.push({ id:'mydata', cat:'내 데이터', my:true, title:'내 가공 데이터 (직접 저장)', kw:'내 가공 데이터 저장 소재 공구 절삭조건 ap ae s f 메모 사용자', note:'직접 쓰는 가공 조건을 저장합니다. 이 기기의 브라우저에만 저장되므로, 중요한 데이터는 내보내기로 파일 백업을 해두세요.' });
const CATS = ['나사·탭', '공차·끼워맞춤', '표면', '프로그램', '기계요소', '오링', '재료·기타', '계산', '내 데이터', '앱 정보'];
const ORD = ['mtap', 'mtapf', 'unc', 'rm', 'pt', 'pf', 'recoil', 'cap'], ordOf = s => ORD.indexOf(s.id) + 1 || 99;
SECTIONS.sort((a, b) => (CATS.indexOf(a.cat) - CATS.indexOf(b.cat)) || (ordOf(a) - ordOf(b)));

(function () {
  const css = `
  #gv{display:none;width:100%;min-width:0;padding:10px 10px 80px;max-width:500px;margin:0 auto;color:var(--text-main)}
  body.gmode .container{display:none} body.gmode #gv{display:block} body{padding-bottom:64px}
  #gnav{position:fixed;left:0;right:0;bottom:0;display:flex;background:var(--card-bg);border-top:1px solid var(--border-color);z-index:50;padding-bottom:env(safe-area-inset-bottom,0)}
  #gnav button{flex:1;padding:12px 0;border:0;background:none;color:var(--muted);font-size:.9rem;font-weight:bold}
  #gnav button.on{color:var(--primary);box-shadow:inset 0 3px 0 var(--primary)}
  #gv .chips{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}
  #gv .chip{padding:6px 12px;border:1px solid var(--border-color);border-radius:16px;background:var(--card-bg);color:var(--text-sub);font-size:.82rem}
  #gv .chip.on{background:var(--primary);color:#fff;border-color:var(--primary)}
  #gv .sec{background:var(--card-bg);border:1px solid var(--border-color);border-radius:6px;margin:10px 0;overflow:hidden}
  #gv .sh{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;font-weight:bold;font-size:.92rem}
  #gv .star{border:0;background:none;font-size:1.2rem;color:var(--muted-light)} #gv .star.on{color:#f0ad00}
  #gv .tw{overflow-x:auto;max-width:100%} #gv table{width:100%;border-collapse:collapse;font-size:.85rem}
  #gv th{background:var(--surface-2);text-align:left;padding:6px 10px;white-space:nowrap}
  #gv td{padding:6px 10px;border-top:1px solid var(--border-color)}
  #gv .nt{padding:8px 12px;font-size:.78rem;color:var(--muted);border-top:1px solid var(--border-color)}
  #gv .gh{font-size:.8rem;color:var(--muted);margin:16px 2px 2px;font-weight:bold} #gv .sh{cursor:pointer}
  #gv .tri{position:relative;max-width:380px;margin:6px auto} #gv .tri svg{width:100%;display:block}
  #gv .tpos{position:absolute;transform:translate(-50%,-50%);display:flex;align-items:center;gap:3px;font-weight:bold;font-size:.85rem;color:var(--primary);margin:0;white-space:nowrap}
  #gv .tpos input{width:70px!important;padding:5px 2px!important;text-align:center;margin:0!important;font-size:.9rem}
  #gv .tpos input::placeholder{color:#8a8a8a;opacity:1}
  #gv .ver{font-size:.75rem;color:var(--muted-light);margin-top:16px}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  let favs = []; try { favs = JSON.parse(localStorage.getItem('guideFavs') || '[]'); } catch (e) {}
  let cat = '전체', q = '';
  const cats = ['전체', '★ 즐겨찾기', ...new Set(SECTIONS.map(s => s.cat))];
  const gv = document.createElement('div'); gv.id = 'gv';
  gv.innerHTML = '<h1 style="font-size:1.1rem;margin:6px 0">📘 현장 가이드북</h1><input id="gq" type="search" placeholder="검색 (예: M8, 1/2, G84, 리코일)"><div class="chips" id="gc"></div><div id="gl"></div><div class="ver" id="gver"></div>';
  document.body.appendChild(gv);
  const nav = document.createElement('div'); nav.id = 'gnav';
  nav.innerHTML = '<button id="nc" class="on">🧮 계산기</button><button id="ng">📘 가이드북</button>';
  document.body.appendChild(nav);
  const nc = nav.querySelector('#nc'), ng = nav.querySelector('#ng');
  const mode = m => { document.body.classList.toggle('gmode', m === 'g'); nc.classList.toggle('on', m === 'c'); ng.classList.toggle('on', m === 'g'); scrollTo(0, 0); };
  nc.onclick = () => mode('c'); ng.onclick = () => mode('g');
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const norm = t => t.toLowerCase().replace(/([a-z])0+(\d)/g, '$1$2');
  function hit(text, q) {
    let t = text.toLowerCase();
    t += ' ' + [...t.matchAll(/([a-z])\s*(\d+)\s*~\s*[a-z]?(\d+)/g)].map(m => { let o = []; for (let n = +m[2]; n <= +m[3] && n - m[2] < 40; n++) o.push(m[1] + n); return o.join(' '); }).join(' ');
    t = norm(t); q = norm(q.replace(/\s+/g, ''));
    if (/^[a-z]\d+(\.\d+)?$/.test(q)) return new RegExp('(^|[^a-z0-9])' + q.replace('.', '\\.') + '(?![0-9])').test(t);
    return t.replace(/\s+/g, '').includes(q);
  }
  const RG = [3, 6, 10, 18, 30, 50, 80, 120, 180, 250];
  const IT = { 6:[6,8,9,11,13,16,19,22,25,29], 7:[10,12,15,18,21,25,30,35,40,46], 8:[14,18,22,27,33,39,46,54,63,72], 9:[25,30,36,43,52,62,74,87,100,115] };
  const SD = { f:{es:[-6,-10,-13,-16,-20,-25,-30,-36,-43,-50]}, g:{es:[-2,-4,-5,-6,-7,-9,-10,-12,-14,-15]}, h:{es:[0,0,0,0,0,0,0,0,0,0]}, k:{ei:[0,1,1,1,2,2,2,3,3,4]}, m:{ei:[2,4,6,7,8,9,11,13,15,17]}, n:{ei:[4,8,10,12,15,17,20,23,27,31]}, p:{ei:[6,12,15,18,22,26,32,37,43,50]} };
  const HOLES = ['H6','H7','H8','H9'], SHAFTS = ['f7','g6','h6','h7','k6','m6','n6','p6'];
  const fs = { size:25, h:'H7', s:'g6' };
  function fitCalc() {
    const d = +fs.size; if (!(d > 0 && d <= 250)) return '<div class="nt">치수는 0보다 크고 250 이하로 입력하세요.</div>';
    const i = RG.findIndex(v => d <= v), hg = +fs.h.slice(1), sl = fs.s[0], sg = +fs.s.slice(1);
    const ES = IT[hg][i], EI = 0; let es, ei;
    if (SD[sl].es) { es = SD[sl].es[i]; ei = es - IT[sg][i]; } else { ei = SD[sl].ei[i]; es = ei + IT[sg][i]; }
    const mm = u => (d + u / 1000).toFixed(3), sg_ = u => (u > 0 ? '+' : '') + u;
    const cmax = ES - ei, cmin = EI - es, type = cmin >= 0 ? '틈새 끼워맞춤' : cmax <= 0 ? '억지 끼워맞춤' : '중간 끼워맞춤';
    return `<div class="tw"><table><tr><th></th><th>편차(µm)</th><th>치수(mm)</th></tr><tr><td>구멍 ${fs.h}</td><td>${sg_(ES)} / ${sg_(EI)}</td><td>${mm(ES)} / ${mm(EI)}</td></tr><tr><td>축 ${fs.s}</td><td>${sg_(es)} / ${sg_(ei)}</td><td>${mm(es)} / ${mm(ei)}</td></tr><tr><td>최대 틈새</td><td colspan="2">${cmax}µm</td></tr><tr><td>최소 틈새</td><td colspan="2">${cmin}µm ${cmin < 0 ? '(음수 = 억지)' : ''}</td></tr><tr><td>판정</td><td colspan="2"><b>${type}</b></td></tr></table></div>`;
  }
  function fitBox() {
    const o = (a, v) => a.map(x => `<option ${x === v ? 'selected' : ''}>${x}</option>`).join('');
    return `<div style="padding:10px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px"><div class="form-group"><label>치수(mm)</label><input data-fit="size" type="number" inputmode="decimal" step="any" value="${fs.size}"></div><div class="form-group"><label>구멍</label><select data-fit="h">${o(HOLES, fs.h)}</select></div><div class="form-group"><label>축</label><select data-fit="s">${o(SHAFTS, fs.s)}</select></div></div><div id="fres">${fitCalc()}</div>`;
  }
  const os = { id:'', cs:'' };
  const oAll = () => (typeof ORING_SECTIONS !== 'undefined' ? ORING_SECTIONS : []).flatMap(x => x.rows);
  function oCalc() {
    const id = parseFloat(os.id); if (!(id > 0)) return '<div class="nt">측정한 내경(mm)을 입력하세요. 예: 24.4</div>';
    const r = oAll().filter(x => !os.cs || +x[2] === +os.cs).map(x => ({ x, d: Math.abs(+x[1] - id) })).sort((a, b) => a.d - b.d).slice(0, 6);
    return `<div class="tw"><table><tr><th>호칭</th><th>내경</th><th>굵기</th><th>외경</th><th>차이</th></tr>${r.map(o => `<tr><td><b>${o.x[0]}</b></td><td>${o.x[1]}</td><td>${o.x[2]}</td><td>${o.x[3]}</td><td>${o.d.toFixed(2)}</td></tr>`).join('')}</table></div>`;
  }
  function oBox() {
    const cs = [...new Set(oAll().map(x => x[2]))].sort((a, b) => a - b);
    return `<div style="padding:10px;display:grid;grid-template-columns:1fr 1fr;gap:8px"><div class="form-group"><label>내경(mm)</label><input data-of="id" type="number" inputmode="decimal" step="any" value="${os.id}"></div><div class="form-group"><label>굵기</label><select data-of="cs"><option value="">전체</option>${cs.map(v => `<option ${v === os.cs ? 'selected' : ''}>${v}</option>`).join('')}</select></div></div><div id="ores">${oCalc()}</div>`;
  }
  let myData = []; try { myData = JSON.parse(localStorage.getItem('guideMyData') || '[]'); } catch (e) {}
  const myDraft = {}; let myMsg = '';
  const myKeys = ['m', 't', 's', 'f', 'ap', 'ae', 'memo'], mySave = () => { try { localStorage.setItem('guideMyData', JSON.stringify(myData)); } catch (e) { myMsg = '저장에 실패했습니다(저장 공간 확인).'; } };
  const myFilter = k => k ? myData.filter(d => hit(myKeys.map(x => d[x] || '').join(' '), k)) : myData;
  function myBox(L) {
    const inp = (key, label, ph, num) => `<div class="form-group"><label>${label}</label><input data-md="${key}" ${num ? 'type="number" inputmode="decimal" step="any"' : 'type="text"'} placeholder="${ph}" value="${esc(myDraft[key] || '')}"></div>`;
    const list = L.length ? `<div class="tw"><table><tr><th>소재</th><th>공구</th><th>S</th><th>F</th><th>Ap</th><th>Ae</th><th>메모</th><th></th></tr>${L.map(d => `<tr><td>${esc(d.m || '')}</td><td>${esc(d.t || '')}</td><td>${esc(d.s || '')}</td><td>${esc(d.f || '')}</td><td>${esc(d.ap || '')}</td><td>${esc(d.ae || '')}</td><td>${esc(d.memo || '')}</td><td><button class="star" data-my="del:${d.id}" aria-label="삭제">✕</button></td></tr>`).join('')}</table></div>` : '<div class="nt">저장된 데이터가 없습니다. 위 칸을 채우고 추가를 누르세요.</div>';
    return `<div style="padding:10px;display:grid;grid-template-columns:1fr 1fr;gap:8px">${inp('m', '소재', '예: SUS304')}${inp('t', '공구', '예: Ø4X30RIB')}${inp('s', 'S (rpm)', '4000', 1)}${inp('f', 'F (mm/min)', '100', 1)}${inp('ap', 'Ap (mm)', '3', 1)}${inp('ae', 'Ae (mm)', '0.1', 1)}</div><div style="padding:0 10px 8px">${inp('memo', '메모 (선택)', '예: 황삭, 냉각수 사용')}<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="chip on" data-my="add">추가</button><button class="chip" data-my="exp">내보내기</button><button class="chip" data-my="copy">복사</button><label class="chip" style="margin:0">가져오기<input type="file" accept=".json,.txt,application/json,text/plain" data-myfile="1" style="display:none"></label><button class="chip" data-my="paste">붙여넣기</button></div>${myMsg ? `<div class="nt" style="padding:6px 0 0">${esc(myMsg)}</div>` : ''}</div>${list}`;
  }
  function myAct(a) {
    myMsg = '';
    if (a === 'add') {
      const d = { id: Date.now().toString(36) }; myKeys.forEach(x => d[x] = (myDraft[x] || '').trim());
      if (!d.m && !d.t) myMsg = '소재나 공구 중 하나는 입력하세요.';
      else { myData.unshift(d); mySave(); myKeys.forEach(x => delete myDraft[x]); myMsg = '추가했습니다.'; }
    } else if (a.startsWith('del:')) { const id = a.slice(4); myData = myData.filter(d => d.id !== id); mySave(); }
    else if (a === 'exp') { myExport(); return; }
    else if (a === 'copy') { myCopy(); return; }
    else if (a === 'paste') { myPaste(); return; }
    render();
  }
  async function myExport() {
    if (!myData.length) { myMsg = '내보낼 데이터가 없습니다.'; render(); return; }
    const json = JSON.stringify(myData, null, 1), name = 'my-cutting-data.json', file = new File([json], name, { type: 'application/json' }), mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    try {
      if (mobile && navigator.share) {
        for (const f of [file, new File([json], 'my-cutting-data.txt', { type: 'text/plain' })]) {
          if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: '내 가공 데이터' }); myMsg = '공유 화면으로 ' + myData.length + '개를 보냈습니다. (' + f.name + ')'; render(); return; }
        }
        await navigator.share({ title: '내 가공 데이터', text: json }); myMsg = '파일 공유가 안 되는 기기라 글자로 보냈습니다. 가져올 때는 글자를 복사한 뒤 붙여넣기를 쓰세요.'; render(); return;
      }
      if (!mobile && window.showSaveFilePicker) { const h = await window.showSaveFilePicker({ suggestedName: name, types: [{ description: 'JSON 파일', accept: { 'application/json': ['.json'] } }] }), wr = await h.createWritable(); await wr.write(json); await wr.close(); myMsg = myData.length + '개를 저장했습니다.'; render(); return; }
    } catch (e) { if (e && e.name === 'AbortError') { myMsg = '내보내기를 취소했습니다.'; render(); return; } }
    const u = URL.createObjectURL(new Blob([json], { type: 'application/json' })), l = document.createElement('a');
    l.href = u; l.download = name; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 1000);
    myMsg = myData.length + '개를 다운로드 폴더로 내보냈습니다.'; render();
  }
  async function myCopy() { try { await navigator.clipboard.writeText(JSON.stringify(myData)); myMsg = myData.length + '개를 클립보드에 복사했습니다.'; } catch (e) { myMsg = '복사에 실패했습니다.'; } render(); }
  async function myPaste() { try { myImportText(await navigator.clipboard.readText()); } catch (e) { myMsg = '붙여넣기에 실패했습니다. 클립보드 권한을 확인하세요.'; render(); } }
  function myImportText(text) {
    try { const arr = JSON.parse(text); if (!Array.isArray(arr)) throw 0; let n = 0; arr.forEach(x => { if (x && (x.m || x.t) && !myData.some(d => myKeys.every(k => (d[k] || '') === (x[k] || '')))) { const d = { id: Date.now().toString(36) + n }; myKeys.forEach(k => d[k] = String(x[k] || '')); myData.push(d); n++; } }); mySave(); myMsg = n + '개를 가져왔습니다.'; }
    catch (e) { myMsg = '가져오기 실패: 올바른 데이터가 아닙니다.'; }
    render();
  }
  function myImport(file) { const r = new FileReader(); r.onload = () => myImportText(r.result); r.readAsText(file); }
  const tv = {}, openS = new Set();
  function toolVals(s) { if (!tv[s.id]) { tv[s.id] = Object.fromEntries(s.fields.map(f => [f[0], f[2]])); tord[s.id] = s.fields.filter(f => f[2] !== '').map(f => f[0]); }
    const st = tv[s.id], v = {}; s.fields.forEach(f => v[f[0]] = f[3] ? st[f[0]] : parseFloat(st[f[0]])); return v; }
  function toolRes(s) { try { return s.run(toolVals(s)); } catch (e) { return '<div class="nt">값을 확인하세요.</div>'; } }
  const SVG_T = {
    right: '<svg viewBox="0 0 340 240" role="img" aria-label="직각삼각형"><polygon points="30,190 260,190 260,40" fill="var(--surface-2)" stroke="var(--text-sub)" stroke-width="2"/><path d="M 260 170 L 240 170 L 240 190" fill="none" stroke="var(--text-sub)" stroke-width="1.5"/><path d="M 78 190 A 48 48 0 0 0 70.2 163.8" fill="none" stroke="var(--primary)" stroke-width="2"/></svg>',
    gen: '<svg viewBox="0 0 340 250" role="img" aria-label="일반 삼각형"><polygon points="30,190 310,190 200,35" fill="var(--surface-2)" stroke="var(--text-sub)" stroke-width="2"/><text x="14" y="206" font-size="13" fill="var(--primary)">A</text><text x="314" y="206" font-size="13" fill="var(--primary)">B</text><text x="196" y="26" font-size="13" fill="var(--primary)">C</text></svg>'
  };
  const TPOS = { right: { X:[42.6, 90.8], Y:[88.2, 47.9], L:[35.3, 38.3], A:[23.5, 71.7] }, gen: { a:[85.9, 40], b:[20.6, 40], c:[50, 88.8], A:[25, 68], B:[77, 68], C:[56, 42] } };
  const tord = {};
  function triBox(s) {
    const v = toolVals(s), st = tv[s.id], ph = s.ph(v) || {}, P = TPOS[s.dia];
    return `<div class="tri">${SVG_T[s.dia]}${s.fields.map(f => `<label class="tpos" style="left:${P[f[0]][0]}%;top:${P[f[0]][1]}%">${f[1]}<input data-tool="${s.id}|${f[0]}" type="number" inputmode="decimal" step="any" value="${st[f[0]]}" placeholder="${st[f[0]] === '' && ph[f[0]] != null ? f3(ph[f[0]]) : ''}"></label>`).join('')}</div><div id="tr_${s.id}" class="tw" style="padding:0 0 4px">${toolRes(s)}</div>`;
  }
  function toolBox(s) {
    if (s.dia) return triBox(s);
    toolVals(s); const st = tv[s.id];
    return `<div style="padding:10px;display:grid;grid-template-columns:1fr 1fr;gap:8px">${s.fields.map(f => `<div class="form-group"><label>${f[1]}</label>${f[3] ? `<select data-tool="${s.id}|${f[0]}">${f[3].map(o => `<option ${o === st[f[0]] ? 'selected' : ''}>${o}</option>`).join('')}</select>` : `<input data-tool="${s.id}|${f[0]}" type="number" inputmode="decimal" step="any" value="${st[f[0]]}">`}</div>`).join('')}</div><div id="tr_${s.id}" class="tw" style="padding:0 0 4px">${toolRes(s)}</div>`;
  }
  function render() {
    const present = CATS.filter(c => SECTIONS.some(s => s.cat === c));
    gc.innerHTML = ['전체', '★ 즐겨찾기', ...present].map(c => `<button class="chip ${c === cat ? 'on' : ''}" data-c="${c}">${c}</button>`).join('');
    const k = q.trim(); let out = '', last = '';
    SECTIONS.forEach(s => {
      if (cat === '★ 즐겨찾기' ? !favs.includes(s.id) : (cat !== '전체' && s.cat !== cat)) return;
      let body, nt = s.note ? `<div class="nt">${esc(s.note)}</div>` : '';
      if (s.my) {
        const L = myFilter(k); if (k && !L.length && !hit(s.title + ' ' + (s.kw || ''), k)) return;
        body = myBox(k && !L.length ? myData : L) + nt;
      } else if (s.calc || s.fields) {
        if (k && !hit(s.title + ' ' + (s.kw || ''), k)) return;
        body = (s.fields ? toolBox(s) : s.calc === 'o' ? oBox() : fitBox()) + nt;
      } else {
        let rows = k ? s.rows.filter(r => hit(r.join(' '), k)) : s.rows;
        if (k && !rows.length && hit(s.title + ' ' + (s.kw || ''), k)) rows = s.rows;
        if (!rows.length) return;
        body = `<div class="tw"><table><tr>${s.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>` + nt;
      }
      const open = k || openS.has(s.id);
      if (cat === '전체' && s.cat !== last) { out += `<h3 class="gh">${s.cat}</h3>`; last = s.cat; }
      out += `<div class="sec"><div class="sh" data-t="${s.id}"><span>${open ? '▾' : '▸'} ${esc(s.title)}</span><button class="star ${favs.includes(s.id) ? 'on' : ''}" data-f="${s.id}" aria-label="즐겨찾기">★</button></div>${open ? body : ''}</div>`;
    });
    gl.innerHTML = out || '<p class="nt">결과가 없습니다. 다른 검색어를 입력하거나 분류를 바꿔 보세요.</p>';
  }
  const gc = gv.querySelector('#gc'), gl = gv.querySelector('#gl'), gver = gv.querySelector('#gver');
  gv.querySelector('#gq').oninput = e => { q = e.target.value; render(); };
  gv.addEventListener('input', e => { const f = e.target.dataset.fit; if (!f) return; fs[f] = e.target.value; document.getElementById('fres').innerHTML = fitCalc(); });
  gv.addEventListener('input', e => { const f = e.target.dataset.of; if (!f) return; os[f] = e.target.value; document.getElementById('ores').innerHTML = oCalc(); });
  gv.addEventListener('input', e => {
    const t = e.target.dataset.tool; if (!t) return;
    const [id, key] = t.split('|'), s = SECTIONS.find(x => x.id === id), st = tv[id];
    st[key] = e.target.value;
    if (s.dia) {
      const ord = tord[id] = (tord[id] || []).filter(k => k !== key); if (st[key] !== '') ord.push(key);
      while (s.fields.filter(f => st[f[0]] !== '').length > s.lim) {
        const old = ord.shift(); if (old === undefined) break; st[old] = '';
        const el = gv.querySelector(`[data-tool="${id}|${old}"]`); if (el) el.value = '';
      }
      const ph = s.ph(toolVals(s)) || {};
      s.fields.forEach(f => { const el = gv.querySelector(`[data-tool="${id}|${f[0]}"]`); if (el) el.placeholder = st[f[0]] === '' && ph[f[0]] != null ? f3(ph[f[0]]) : ''; });
    }
    document.getElementById('tr_' + id).innerHTML = toolRes(s);
  });
  gv.addEventListener('input', e => { const k = e.target.dataset.md; if (k) myDraft[k] = e.target.value; });
  gv.addEventListener('change', e => { if (e.target.dataset.myfile && e.target.files[0]) myImport(e.target.files[0]); });
  gv.onclick = e => {
    if (e.target.dataset.my) { myAct(e.target.dataset.my); return; }
    const c = e.target.dataset.c, f = e.target.dataset.f, th = e.target.closest('.sh');
    if (c) { cat = c; render(); }
    else if (f) { favs = favs.includes(f) ? favs.filter(x => x !== f) : [...favs, f]; try { localStorage.setItem('guideFavs', JSON.stringify(favs)); } catch (er) {} render(); }
    else if (th) { const id = th.dataset.t; openS.has(id) ? openS.delete(id) : openS.add(id); render(); }
  };
  gver.textContent = '가이드북 v' + GUIDE_VERSION;
  render();
})();

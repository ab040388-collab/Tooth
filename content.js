/* =====================================================================
   診所新人助理教學手冊 — 內容資料
   ---------------------------------------------------------------------
   只要改這個檔案就能新增或修改內容，不必動 index.html。

   每個章節 (category)：
     id     章節代號（英文，也會出現在網址 #id）
     name   章節名稱
     icon   顯示在選單上的小圖示
     items  這個章節的卡片

   每張卡片 (item)：
     id         卡片代號（英文，不可重複）。圖片預設讀 images/<id>.jpg
     title      標題
     body       內文（可寫 HTML）
     img        (選填) 指定其他圖片路徑；寫 false 代表這張卡片不需要圖片
     checklist  (選填) 勾選清單，每天自動重置
     draft      (選填) true = 顯示「草稿・待確認」標籤，確認後刪掉這行即可

   內容來源：Google 雲端「助理教學」資料夾（MATISE 診療台說明書、
   RAYSCAN α 定位指南、Beta mini、DMG MixStar、Waterlase、NSK Surgic Pro2 手冊）。
   沒有標 draft 的卡片都是照原始資料整理；標 draft 的是通用寫法，請依診所實際做法修改。
   ===================================================================== */

const MANUAL = [
  {
    id: 'map', name: '環境配置', icon: '🗺️',
    items: [
      {
        id: 'map_1', title: '1F 配置圖與分機',
        body: `
          <div class="phone-header">電話分機（圖上藍字）</div>
          <ul class="map-list">
            <li><strong>11、12、13：</strong>櫃台</li>
            <li><strong>14：</strong>休息室</li>
            <li><strong>15：</strong>X光室</li>
            <li><strong>16：</strong>第7診</li>
          </ul>
          <table class="map-table">
            <thead><tr><th width="22%">冷氣</th><th>對應區域</th></tr></thead>
            <tbody>
              <tr><td>冷氣 1</td><td>助理休息室、櫃台、候診區</td></tr>
              <tr><td>冷氣 2</td><td>X光室、廁所、衛教區、第7診</td></tr>
            </tbody>
          </table>
          <p class="tip"><strong>💡 診間代號：</strong>器械上標的數字就是診間代號，第7診是 <span class="dot dot-grey"></span>107（灰）。</p>`
      },
      {
        id: 'map_2', title: '2F 配置圖與分機',
        body: `
          <div class="phone-header">電話分機（圖上藍字）</div>
          <ul class="map-list">
            <li><strong>21 ~ 26：</strong>第1診 ~ 第6診</li>
            <li><strong>27：</strong>消毒室</li>
            <li><strong>28：</strong>休息室</li>
          </ul>
          <table class="map-table">
            <thead><tr><th width="22%">冷氣</th><th>對應區域</th></tr></thead>
            <tbody>
              <tr><td>冷氣 3</td><td>走廊、第1診</td></tr>
              <tr><td>冷氣 4</td><td>第2診、第3診</td></tr>
              <tr><td>冷氣 5</td><td>第4診、2F X光室、第5診</td></tr>
              <tr><td>冷氣 6</td><td>第6診、消毒室、醫修室</td></tr>
            </tbody>
          </table>
          <table class="map-table" style="margin-top:16px">
            <thead><tr><th>診間</th><th>代號（器械標註）</th></tr></thead>
            <tbody>
              <tr><td>第1診</td><td><span class="dot dot-red"></span>201（紅）</td></tr>
              <tr><td>第2診</td><td><span class="dot dot-green"></span>202（綠）</td></tr>
              <tr><td>第3診</td><td><span class="dot dot-yellow"></span>203（黃）</td></tr>
              <tr><td>第4診</td><td><span class="dot dot-orange"></span>204（橘）</td></tr>
              <tr><td>第5診</td><td><span class="dot dot-blue"></span>205（藍）</td></tr>
              <tr><td>第6診</td><td><span class="dot dot-purple"></span>206（紫）</td></tr>
              <tr><td>第7診（1F）</td><td><span class="dot dot-grey"></span>107（灰）</td></tr>
            </tbody>
          </table>`
      }
    ]
  },

  {
    id: 'open', name: '開關診流程', icon: '⏰',
    items: [
      {
        id: 'open_1', title: '開診前檢查', img: false, draft: true,
        body: `<p>每天第一位病人進來前完成。勾選記錄只存在這台裝置上，隔天會自動清空。</p>`,
        checklist: [
          '打開空壓機、吸唾機',
          '打開各診療台電源總開關',
          '確認排水箱的進氣壓力表在 4.5 ~ 5.5 kg',
          '確認 H/P 壓力表在 3 kg 左右',
          '確認吸唾力量正常（逆流閥有拉到底）',
          '補齊各診間耗材：手套、口罩、紙杯、圍兜、棉捲',
          '確認今日滅菌包數量足夠，且包上的滅菌指示劑已變色',
          '櫃台開機、確認健保讀卡機連線正常',
          '看今日約診表，先準備好特殊治療需要的器械'
        ]
      },
      {
        id: 'open_2', title: '關診前檢查', img: false, draft: true,
        body: `<p>最後一位病人離開後完成，最後離開的人負責確認。</p>`,
        checklist: [
          '所有用過的器械送到消毒室，不留在診間過夜',
          '每台診療台吸唾管吸清水沖洗管路',
          '擦拭消毒診療台、檯面、燈把',
          '關閉各診療台電源總開關',
          '關閉空壓機、吸唾機',
          '高溫高壓鍋最後一鍋完成並取出，記錄滅菌紀錄表',
          '倒垃圾；感染性廢棄物放到指定區域',
          '櫃台日結、關電腦',
          '關冷氣、關燈、鎖門'
        ]
      }
    ]
  },

  {
    id: 'chair', name: '診療台操作', icon: '🦷',
    items: [
      {
        id: 'chair_1', title: '基本功能介紹',
        body: `
          <p>本診所的診療台是 <strong>MATISE</strong>，請對照圖片中的編號：</p>
          <ul class="info-list">
            <li><strong>1. 控制面板</strong></li>
            <li><strong>2. 電源總開關</strong></li>
            <li><strong>3. H/P 氣壓大小調整</strong></li>
            <li><strong>4. 慢速電動磨牙機</strong>（選配）</li>
            <li><strong>5. FARO LED 反射式頭燈</strong></li>
            <li><strong>6. H/P 腳踏開關</strong></li>
          </ul>`
      },
      {
        id: 'chair_2', title: '控制面板',
        body: `
          <table class="map-table">
            <tbody>
              <tr><td width="12%">1</td><td>記憶位置 S1</td><td width="12%">7</td><td>椅背後傾</td></tr>
              <tr><td>2</td><td>記憶位置 S2</td><td>8</td><td>椅背前傾</td></tr>
              <tr><td>3</td><td>記憶位置（復位，0）</td><td>9</td><td>痰盆沖洗</td></tr>
              <tr><td>4</td><td>漱口鍵（自動記憶最後位置）</td><td>10</td><td>頭燈開關</td></tr>
              <tr><td>5</td><td>診療椅上升</td><td>11</td><td>給水開關</td></tr>
              <tr><td>6</td><td>診療椅下降</td><td>12</td><td>溫水裝置開關</td></tr>
            </tbody>
          </table>
          <p class="tip"><strong>💡 設定記憶位置：</strong>先用手動按鍵調整到需要的位置，確認後長壓要記錄的按鍵（S1 或 S2），聽到「嗶」聲就記好了。</p>`
      },
      {
        id: 'chair_3', title: 'FARO 頭燈',
        body: `
          <ul class="info-list">
            <li><strong>無段模式：</strong>亮度漸進變化。手桿向左變亮、向右變暗；長壓到最亮或最暗會「嗶」一聲。</li>
            <li><strong>有段模式：</strong>亮度分四階。手桿向左切到高亮度、向右切到低亮度；到最高或最低會「嗶」一聲。</li>
            <li><strong>切換模式：</strong>手桿向左長壓超過 5 秒，聽到「嗶嗶」聲就切換完成。</li>
            <li><strong>握柄可拆下高溫消毒</strong>（最高 134°C）：把旋鈕輕輕轉開，向外輕拉就能取下。</li>
          </ul>
          <p class="warn">LED 燈泡如果閃爍或不亮，請聯絡廠商維修或更換。</p>`
      },
      {
        id: 'chair_4', title: '水 / 氣調整',
        body: `
          <p>旋鈕都是<strong>逆時針轉 = 加大</strong>。</p>
          <ul class="info-list">
            <li><strong>1. 總開關</strong>　<strong>2. 指示燈</strong></li>
            <li><strong>3、11.</strong> 洗牙機水量調整</li>
            <li><strong>4.</strong> L/P 水量調整</li>
            <li><strong>5、6.</strong> H/P 水量調整</li>
            <li><strong>7.</strong> 設定記憶鍵</li>
            <li><strong>8.</strong> L/P 氣量調整</li>
            <li><strong>9、10.</strong> H/P 氣量調整</li>
          </ul>
          <p class="tip"><strong>💡 手機不出水？</strong>先檢查這裡對應的水量旋鈕是不是被轉小或關掉了。</p>`
      },
      {
        id: 'chair_5', title: '腳踏開關',
        body: `
          <ul class="info-list">
            <li><strong>踩 A（右）：</strong>H/P 運轉。</li>
            <li><strong>踩 W（左）：</strong>H/P 運轉加噴水。</li>
            <li>兩者都能用踩的深淺控制速度（輕踩慢、重踩快）。</li>
          </ul>
          <p class="tip"><strong>💡</strong> 腳踏板硬度分三種，出廠都是中間強度，要調整請洽原廠人員。</p>`
      },
      {
        id: 'chair_6', title: 'H/P 壓力表與托盤氣煞',
        body: `
          <ul class="info-list">
            <li><strong>1. 氣壓式煞車：</strong>按住可移動盤面高低，放開即鎖定。</li>
            <li><strong>2. H/P 使用壓力：</strong>建議在 <strong>3 kg 左右</strong>。</li>
          </ul>`
      },
      {
        id: 'chair_7', title: '側面：吸唾過濾杯與逆流閥',
        body: `
          <ul class="info-list">
            <li><strong>1.</strong> 痰盆沖水大小調整</li>
            <li><strong>2.</strong> 給水杯水量大小調整</li>
            <li><strong>3. AIR 吸唾器過濾杯：</strong>往逆時針方向打開。</li>
            <li><strong>4.</strong> 水（WATER）外接　<strong>5.</strong> AIR（氣）外接　<strong>6.</strong> 110V 插座</li>
            <li><strong>7.</strong> 漱口杯溫水開關（選配）</li>
            <li><strong>8. W 吸唾器逆流閥：</strong>把閥門往上推逆流約 20 秒，完成後往下拉到底。</li>
          </ul>
          <p class="warn">逆流完如果吸唾力量變小，檢查閥門有沒有正確拉到最底。</p>`
      },
      {
        id: 'chair_8', title: '椅子腳控開關',
        body: `
          <p>雙手不方便時，可以用腳控制：</p>
          <ul class="info-list">
            <li><strong>1.</strong> 椅位上升、下降，靠背上、靠背下。</li>
            <li><strong>2.</strong> 記憶 S1、記憶 S2、復位、漱口。</li>
          </ul>`
      },
      {
        id: 'chair_9', title: '集油瓶與排水箱（緊急總開關）',
        body: `
          <p><strong>集油瓶：</strong>收集 H/P 培林多餘的保養油。要目測油位，不定期清理。</p>
          <p><strong>排水箱內：</strong></p>
          <ul class="info-list">
            <li><strong>1.</strong> 進氣總開關</li>
            <li><strong>2.</strong> 進水總開關</li>
            <li><strong>3. 進氣壓力表：</strong>正常使用 <strong>4.5 ~ 5.5 kg</strong>。</li>
          </ul>
          <p class="warn">機器發生故障（漏水、漏氣、停不下來）時，立刻關閉 1 進氣、2 進水總開關，並通知廠商。</p>`
      },
      {
        id: 'chair_10', title: '慢速電動磨牙機（選配）',
        body: `
          <ul class="info-list">
            <li><strong>SPEED ＋／－：</strong>調整轉速。</li>
            <li><strong>SELECT：</strong>切換比例（x100、x1000、x10000）。</li>
            <li><strong>REV 鍵：</strong>切換正轉／反轉。</li>
          </ul>
          <p class="tip"><strong>💡 讀轉速：</strong>螢幕數字要配合比例燈一起看。例如螢幕顯示 12、比例燈在 x1000，就是 12,000 轉。</p>
          <p class="tip"><strong>⚠️ 故障排除：</strong>進氣壓力太低時會顯示故障。把主機放回掛架，再拿起來就會解除。</p>`
      },
      {
        id: 'chair_11', title: '安全注意事項',
        body: `
          <ul class="info-list">
            <li>有異常時，拔掉電源插頭，關閉進氣、進水開關，並聯絡服務中心。</li>
            <li>機台被水浸泡過後<strong>不要打開電源</strong>，請聯絡服務中心修理。</li>
            <li>電源插頭不要插在多孔延長線上。</li>
            <li>使用電壓為 AC 110V / 60Hz。</li>
          </ul>`
      }
    ]
  },

  {
    id: 'xray', name: 'X光拍攝', icon: '🩻',
    items: [
      {
        id: 'xray_1', title: '拍攝程式操作（RAYSCAN α）',
        body: `
          <ol class="steps">
            <li><strong>確認病患：</strong>掛號軟體會自動帶入病患。確認沒選錯人後，點左側工具列的拍攝圖示。</li>
            <li><strong>選擇拍攝類型：</strong>Pano、CT 或 CEPH，拍攝程式會自動啟動並連動 X 光機。</li>
            <li><strong>選擇模式與劑量：</strong>程式會依病患類型自動選劑量；成人身形較寬胖可手動調整。</li>
            <li><strong>協助病患準備：</strong>穿鉛衣，移除上半身金屬物（眼鏡、耳環、項鍊、髮夾等）；站到腳印上、站直挺胸、雙手交握把手、前牙咬進咬合棒凹槽。</li>
            <li><strong>對位：</strong>打開對位雷射線，用 X 光機螢幕或遙控器調整。CT 可打開藍光模式調整拍攝範圍。</li>
            <li><strong>拍攝：</strong>按 Ready（曝射按鈕變綠色），離開 X 光室並關門，<strong>長按曝射鈕直到拍攝結束</strong>才放開。</li>
            <li><strong>儲存：</strong>可微調影像，按 Confirm 儲存；Retake 重新拍攝；Reject 放棄影像。</li>
          </ol>`
      },
      {
        id: 'xray_2', title: 'PANO 定位',
        body: `
          <ol class="steps">
            <li><strong>拍攝前準備：</strong>鉛衣、移除金屬物、站腳印、咬咬合棒（前牙咬進凹槽）。</li>
            <li><strong>正中線（矢狀線）：</strong>對準病患頭部正中央，需要時適度轉動病患頭部。</li>
            <li><strong>水平線：</strong>用 CT 鏡子旁的把手調整，要通過病患的<strong>法蘭克福平面</strong>（眼窩下緣到耳珠的平面）。</li>
            <li><strong>犬齒線：</strong>請病患咬著咬棒張嘴露牙，用觸控螢幕或遙控器把犬齒線對到一側犬齒正中央（無牙則對嘴角）。</li>
            <li><strong>拍攝前確認：</strong>轉動頭靠架輕夾固定頭部；請病患舌頭頂上顎、閉眼不動；最後再確認所有雷射線位置。</li>
          </ol>
          <p class="tip"><strong>無牙／缺牙患者：</strong>移除咬合棒，改用無牙下巴靠架，調整頭靠架固定（可讓病患咬棉條，避免牙齒影像重疊）。</p>
          <p class="tip"><strong>拍完檢查：</strong>A 下巴靠架與前牙成一直線；B 微笑曲線正常；C 兩側舌骨位置相同、大小相似。</p>`
      },
      {
        id: 'xray_3', title: '不正確的 Pano 影像',
        body: `
          <table class="map-table">
            <thead><tr><th>看到的問題</th><th>原因</th><th>修正</th></tr></thead>
            <tbody>
              <tr><td>前牙區放大</td><td>犬齒線太靠近門牙</td><td>把犬齒線調到正確位置</td></tr>
              <tr><td>下顎前牙區模糊＋放大</td><td>下顎前牙咬合往後</td><td>咬在咬合棒正確位置，並確認犬齒線</td></tr>
              <tr><td>下顎前牙區縮短</td><td>頭向前傾</td><td>水平線通過法蘭克福平面</td></tr>
              <tr><td>下顎前牙區增長</td><td>頭向後仰</td><td>水平線通過法蘭克福平面</td></tr>
              <tr><td>TMJ 不對稱、後牙區放大</td><td>頭傾斜不正</td><td>正中線對齊病患中線</td></tr>
              <tr><td>後牙區放大</td><td>牙弓斜靠一邊</td><td>牙弓中線放在正確位置</td></tr>
              <tr><td>下顎前牙區根部模糊</td><td>駝背（頸部、背部彎曲）</td><td>頸椎和背部打直</td></tr>
              <tr><td>上顎被黑影覆蓋</td><td>舌頭沒頂上顎</td><td>拍攝時舌頭頂上顎</td></tr>
            </tbody>
          </table>`
      },
      {
        id: 'xray_4', title: 'CBCT、TMJ、SINUS 定位',
        body: `
          <p><strong>CBCT：</strong>準備、正中線、水平線步驟同 PANO（不需要對犬齒線），拍攝中請病患閉眼不動。可加用前額靠架：調整機器高度讓額頭靠上，再上下調整靠架。</p>
          <p><strong>TMJ：</strong>移除下巴靠架，改用 TMJ 專用靠架（可與 Sinus 靠架結合），依要拍的左右側轉向，雷射線對準病患眼角，調整頭靠架讓病患穩定。</p>
          <p><strong>SINUS：</strong>更換 SINUS 專用下巴座，咬合棒放反方向（咬合位置向外），調整頭靠架固定病患。</p>`
      },
      {
        id: 'xray_5', title: '不正確的 CBCT 影像',
        body: `
          <table class="map-table">
            <thead><tr><th>看到的問題</th><th>原因</th><th>修正</th></tr></thead>
            <tbody>
              <tr><td>影像傾斜</td><td>牙弓向左或右傾斜</td><td>重新對齊臉部正中線</td></tr>
              <tr><td>影像晃動</td><td>拍攝時晃動</td><td>請病患站挺、不要移動</td></tr>
              <tr><td>金屬散射</td><td>金屬飾品沒拿掉</td><td>移除耳環、髮夾、項鍊、眼鏡等</td></tr>
              <tr><td>前牙區不在範圍內</td><td>犬齒線在前牙後方</td><td>調整犬齒線到前牙區</td></tr>
            </tbody>
          </table>`
      },
      {
        id: 'xray_6', title: 'CEPH 定位', img: false,
        body: `
          <ul class="info-list">
            <li><strong>側顱：</strong>耳靠棒固定病患，直視前方；感應器在病患右方；眉心棒頂在鼻梁最凹處（Nasion）。</li>
            <li><strong>PA（由後往前）：</strong>病患面對感應器，耳靠棒固定、直視前方，<strong>不要用眉心棒</strong>。</li>
            <li><strong>SMV：</strong>病患背對感應器，頭向後仰；建議讓病患坐著拍。</li>
            <li><strong>CARPUS（手腕）：</strong>把拍攝手板用螺絲固定在 CEPH 架上，病患手腕放在記號區內，輕放即可、不要用力。</li>
          </ul>`
      },
      {
        id: 'xray_7', title: '狀態燈、遙控器與疑難排解',
        body: `
          <table class="map-table">
            <thead><tr><th>燈號</th><th>意義</th></tr></thead>
            <tbody>
              <tr><td>藍</td><td>待命中</td></tr>
              <tr><td>綠</td><td>準備拍攝</td></tr>
              <tr><td>黃</td><td>X 光曝射中</td></tr>
              <tr><td>紅</td><td>機器異常</td></tr>
            </tbody>
          </table>
          <p><strong>紅燈（機器異常）時：</strong></p>
          <ol class="steps">
            <li>拍照或記下觸控螢幕上的錯誤代碼。</li>
            <li>關閉 X 光機開關，等 3 秒再打開，通常就能繼續使用。</li>
            <li>之後仍請聯絡瑞麗技術支援，告知錯誤代碼（02-2250-2238）。</li>
          </ol>
          <p class="tip"><strong>螢幕出現時鐘符號、按不了 Ready：</strong>X 光機溫度過高，保護機制啟動，等倒數結束就能正常使用；常發生請聯絡技術支援。</p>
          <p class="warn">無法開機時，先檢查是不是誤觸了「緊急停機旋鈕」；關機時也注意不要誤觸。</p>`
      }
    ]
  },

  {
    id: 'device', name: '儀器操作', icon: '⚙️',
    items: [
      {
        id: 'device_1', title: '回填槍（Beta mini 根管充填機）', img: false,
        body: `
          <p><strong>充電：</strong></p>
          <ul class="info-list">
            <li>充電前先關機。第一次使用要充滿 6 小時以上，之後約 1.5 小時充飽；開機顯示 3 格電即充飽，可使用約 1.5 小時。</li>
            <li>剩 1 格電就充電。電力不足時加熱溫度可能不夠，GP 流動性變差。</li>
            <li>充電變壓器<strong>不可和其他牌子混用</strong>，建議貼標籤註明儀器名稱。</li>
            <li>用原廠扳手把輸送銀針和加熱艙鎖緊，避免 GP 滲漏，但不要過度用力以免滑牙。</li>
          </ul>
          <p><strong>清潔：</strong></p>
          <ul class="info-list">
            <li>清潔主機和充電座前先拔電源，用擰乾的酒精紗布擦表面。</li>
            <li>每次使用後，隔熱保護套要高溫消毒。</li>
            <li>輸送銀針使用前後用酒精紗布擦，螺紋處不需清 GP 殘留，以免損壞。</li>
            <li>每 1–2 週：清空 GP、等主機冷卻，取出金屬推桿擦乾淨；拆下輸送銀針，用清潔刷清加熱艙。GP 太硬時可先加熱到 200°C 融化再刷。</li>
          </ul>
          <p class="tip">廠商：亞鼎企業 02-2396-5585</p>`
      },
      {
        id: 'device_2', title: 'DMG MixStar 攪拌機', img: false,
        body: `
          <ol class="steps">
            <li>接上電源線。</li>
            <li>開啟電源開關。</li>
            <li>裝上材料和 Tip。</li>
            <li>輕按「開始／停止」鍵開始，再按一次停止。</li>
            <li>攪拌結束 10 分鐘後會休眠，下次按任一鍵回到待機，再從步驟 3 開始。</li>
          </ol>
          <p class="tip"><strong>⚠️ 故障排除：</strong>雙手同時按住 ＋ 和 － 不放，直到托盤推到底後自動退回，攪拌管會強制歸位。如果沒反應，關電源、拔插頭，5 分鐘後再接上，機器會強制歸零。</p>`
      },
      {
        id: 'device_3', title: '水雷射（Waterlase）：認識機器', img: false,
        body: `
          <ul class="info-list">
            <li><strong>正面：</strong>主機、觸控螢幕、光纖管與支撐、手機（Handpiece）、<strong>緊急停止鈕</strong>、腳踏板、輪子（前輪有煞車）。</li>
            <li><strong>背面：</strong>空氣輸入孔、腳踏板接孔、電源線接頭與主電源開關、<strong>鑰匙開關</strong>、通風孔、自動水位警示。</li>
            <li><strong>水箱：</strong>水位不足會自動警示。只能用純水或蒸餾水，<strong>不可用自來水</strong>。</li>
          </ul>
          <p class="warn">只有受過訓練、讀過操作手冊的人員可以操作。機器或病人發生危險時，按緊急停止鈕。</p>`
      },
      {
        id: 'device_4', title: '水雷射：螢幕設定', img: false,
        body: `
          <ul class="info-list">
            <li><strong>噴水／空氣模式：</strong>Auto（踩腳踏板才出）、ON（持續）、OFF（關閉）；水量、空氣量用 ＋／－ 調整。</li>
            <li><strong>功率、PPS（每秒脈衝數）：</strong>用 ＋／－ 調整。</li>
            <li><strong>H/S 模式：</strong>H 模式（60µs）可用於軟、硬組織快速切除；S 模式（700µs）只用於軟組織切開、止血、包紮。</li>
            <li><strong>預設模組：</strong>出廠有 16 組。調好數值後按預設鍵，長按該鍵 4 秒即可存成新的預設。</li>
            <li><strong>功能鍵：</strong>調整導引光、LED 照明亮度、面板音量；也有探頭校正設定。</li>
            <li><strong>回收水鍵：</strong>把手機和光纖管內的水退回水箱。<strong>更換手機、加水或關機前都要按。</strong></li>
          </ul>`
      },
      {
        id: 'device_5', title: '水雷射：更換探頭與注意事項', img: false,
        body: `
          <ol class="steps">
            <li>從手機取下探頭前，先按「待機」。</li>
            <li>手機放入探頭置放器，左手拇指往上推手機讓它脫離探頭，轉動置放器關閉缺口。</li>
            <li>選好探頭，置放器傾斜並用左手拇指蓋住缺口；手機像握筆一樣輕握，孔對準探頭，用食指施力下壓裝上。</li>
            <li>手機水平拉出置放器，確認有正確連接。</li>
            <li>把水量從 OFF 改成 ON，檢查手機的出水量、空氣量後即可使用。</li>
          </ol>
          <p class="warn">用鑷子夾探頭，不要用手拿（會污染）。探頭不可直接碰硬組織或插進牙齒、骨頭的窄縫；不可垂直照射汞合金或金屬表面；光纖管不可彎折或拉扯；主機上不要放酒精或水。</p>`
      },
      {
        id: 'device_6', title: 'NSK 植牙機（Surgic Pro2）：面板與腳踏', img: false,
        body: `
          <ul class="info-list">
            <li><strong>SPEED：</strong>設定馬達轉速。</li>
            <li><strong>TORQUE：</strong>設定最大扭力。</li>
            <li><strong>PROGRAM：</strong>選擇程序 1 ~ 8；同時按 ▽△ 選植體系統。</li>
            <li><strong>MEMORY：</strong>儲存程序參數（齒輪比、轉速、方向、扭力、冷卻液、燈光）。</li>
            <li><strong>齒輪比鍵、正／反轉鍵、校正鍵、冷卻液鍵（0 ~ 5）、燈光鍵（關／低／高）。</strong></li>
          </ul>
          <p><strong>腳踏控制器：</strong></p>
          <ul class="info-list">
            <li><strong>左鍵：</strong>冷卻液流量。</li>
            <li><strong>中鍵：</strong>換程序號碼（按住 2 秒回到 1）。</li>
            <li><strong>右鍵：</strong>改變旋轉方向。</li>
            <li><strong>增速踏板：</strong>踩下啟動馬達。</li>
          </ul>
          <p class="tip">腳踏控制器用 3 顆 AAA 鹼性電池，不可用充電電池、不可新舊混用。螢幕電池圖示閃爍就要換電池。</p>`
      },
      {
        id: 'device_7', title: 'NSK 植牙機：使用準備與檢查', img: false,
        body: `
          <ol class="steps">
            <li>主機電源開關在關（O 側）的狀態下插上電源。</li>
            <li>掛上冷卻液掛架，裝沖洗管：<strong>電源關著時才裝</strong>，管子要確實放在滾輪上，小心手指被夾。</li>
            <li>沖洗管插輸液瓶：先關管夾、插管針、打開管蓋讓空氣進入，再打開管夾。</li>
            <li>連接馬達線（對齊標記推入，聽到「咔」聲），裝上<strong>已滅菌</strong>的手機（旋轉到「咔」聲）。</li>
            <li>用管夾把沖洗管固定在馬達線上。</li>
            <li>打開電源（I 側），螢幕顯示 CONNECT，腳踏連上後回到正常畫面。</li>
            <li>讓馬達運轉 1 分鐘，檢查：有無異常晃動、振動、噪音；沖洗和冷卻液流量是否正常；停機後馬達和手機有沒有異常發熱。</li>
          </ol>
          <p class="warn">鑽頭流出的食鹽水若有顏色，可能是鑽頭內部生鏽，要換鑽頭。若食鹽水從角度頭後端漏出，停止使用。</p>`
      },
      {
        id: 'device_8', title: 'NSK 植牙機：校正', img: false,
        body: `
          <ol class="steps">
            <li><strong>無負載扭力校正：</strong>螢幕顯示「L」，手持馬達不施力，按校正鍵，顯示 PASS 進下一步。</li>
            <li><strong>負載扭力校正：</strong>螢幕顯示「H」，把校正鑽頭插入校正器，手機保持垂直並握穩，按校正鍵，顯示 PASS 進下一步。</li>
            <li><strong>低速轉速校正：</strong>取下校正鑽頭，確認鑽頭不碰任何東西，按校正鍵，顯示 PASS。</li>
            <li><strong>高速轉速校正：</strong>同樣不碰任何東西，按校正鍵，顯示 SUCCESS 即完成。</li>
          </ol>
          <p class="warn">顯示 FAIL：無負載時不小心施力，或負載時沒有施力，都會失敗，重做即可。若一直失敗（例如齒輪過度磨損），請送修。</p>`
      }
    ]
  },

  {
    id: 'instrument', name: '器械準備', icon: '🧰',
    items: [
      {
        id: 'instrument_1', title: '基本包', img: false,
        body: `
          <p>每位病人都要準備，是所有治療盤的基礎。</p>
          <ul class="info-list">
            <li>5 號口鏡</li>
            <li>探針</li>
            <li>stopper</li>
            <li>鑷子</li>
            <li>3way（三用噴槍頭）</li>
            <li>白吸管</li>
          </ul>`
      },
      {
        id: 'tool_1', title: '低速手機與接頭', draft: true,
        body: `<p>由左到右：彎機、彎機、直機、NSK Ti-Max X95L（1:5 增速，紅圈）。下方白色的是對應的接頭。</p>
          <p class="warn">照片來自雲端資料夾，但沒有文字說明。這個接頭的用途（例如手機上油）請確認後補上。</p>`
      },
      {
        id: 'tool_2', title: '增速手機與接頭', draft: true,
        body: `<p>NSK Ti-Max X95L（1:5）和一支手機，搭配下方白色接頭。</p>
          <p class="warn">照片沒有文字說明，用途請確認後補上。</p>`
      },
      {
        id: 'tool_3', title: '高速手機與接頭', draft: true,
        body: `<p>兩支高速手機，搭配下方的白色接頭。</p>
          <p class="warn">照片沒有文字說明，用途請確認後補上。</p>`
      },
      {
        id: 'instrument_2', title: '補牙（樹脂充填）', draft: true,
        body: `
          <ul class="info-list">
            <li><strong>器械：</strong>基本檢查盤、高速手機與車針、低速手機、樹脂充填器、成形片與夾具（視位置）。</li>
            <li><strong>材料：</strong>酸蝕劑、黏著劑、小毛刷、樹脂（依醫師選色）、光照機。</li>
            <li><strong>拋光：</strong>拋光車針或拋光杯、咬合紙。</li>
          </ul>
          <p class="tip"><strong>💡 助理重點：</strong>光照機先測試是否有電；樹脂取用後蓋子馬上蓋回，避免照光變硬。</p>`
      },
      {
        id: 'instrument_3', title: '根管治療', draft: true,
        body: `
          <ul class="info-list">
            <li><strong>器械：</strong>基本檢查盤、根管銼（依醫師習慣型號）、電動馬達（REV/根管模式）、根管長度測定器。</li>
            <li><strong>沖洗：</strong>沖洗針筒與沖洗液（依醫師指示）。</li>
            <li><strong>其他：</strong>橡皮障組（依醫師習慣）、紙針、暫時封填材料。</li>
          </ul>
          <p class="warn">沖洗液可能傷害皮膚與衣物，傳遞時針頭朝下、確認病人已戴護目鏡。</p>`
      },
      {
        id: 'instrument_4', title: '拔牙', draft: true,
        body: `
          <ul class="info-list">
            <li><strong>麻醉：</strong>表面麻醉膏、麻藥針筒、麻藥、針頭。</li>
            <li><strong>器械：</strong>挺子、拔牙鉗（依牙位）、刮匙、紗布。</li>
            <li><strong>視情況：</strong>縫合器械與縫線、止血材料。</li>
          </ul>
          <p class="tip"><strong>💡 衛教：</strong>術後交給病人拔牙衛教單，提醒咬紗布時間與注意事項（依本診所衛教單內容）。</p>`
      },
      {
        id: 'instrument_5', title: '洗牙', draft: true,
        body: `
          <ul class="info-list">
            <li><strong>器械：</strong>基本檢查盤、超音波洗牙機與工作尖、手動刮除器（依醫師習慣）。</li>
            <li><strong>拋光：</strong>低速手機、拋光杯、拋光膏。</li>
            <li><strong>防護：</strong>病人護目鏡，現場人員戴口罩與面罩（噴濺多）。</li>
          </ul>`
      }
    ]
  },

  {
    id: 'sterile', name: '消毒與感染控制', icon: '🧼',
    items: [
      {
        id: 'sterile_1', title: '標準防護原則', img: false, draft: true,
        body: `
          <p>把<strong>每一位病人</strong>都當作可能有傳染病來處理。</p>
          <ul class="info-list">
            <li><strong>治療時：</strong>口罩、手套、護目鏡或面罩；噴濺多的治療加穿隔離衣。</li>
            <li><strong>手套：</strong>一位病人一副，破損立即更換。戴手套前、脫手套後都要洗手。</li>
            <li><strong>手套不能碰的地方：</strong>病歷、電腦、門把、手機。需要碰時先脫手套或用防護膜。</li>
          </ul>`
      },
      {
        id: 'sterile_2', title: '器械處理流程', draft: true,
        body: `
          <ol class="steps">
            <li><strong>回收：</strong>用過的器械放進回收盒送到消毒室，不在診間清洗。</li>
            <li><strong>清洗：</strong>戴厚手套，以超音波清洗機或手工刷洗，去除血液與殘渣。</li>
            <li><strong>乾燥與檢查：</strong>擦乾後檢查有無殘留、鏽蝕、損壞。</li>
            <li><strong>包裝：</strong>放入滅菌袋，貼上或放入化學指示劑，封口並寫上日期。</li>
            <li><strong>滅菌：</strong>放入高溫高壓鍋，依器械種類選擇程式。</li>
            <li><strong>儲存：</strong>確認指示劑已變色、包裝乾燥無破損，再放到乾淨的器械櫃。</li>
          </ol>
          <p class="tip"><strong>💡 手機：</strong>手機（牙鑽）每位病人都要更換並滅菌，滅菌前依廠商說明上油。</p>`
      },
      {
        id: 'sterile_3', title: '高溫高壓鍋操作', draft: true,
        body: `
          <ul class="info-list">
            <li><strong>放置：</strong>滅菌袋紙面對塑膠面，不要塞太滿，讓蒸氣能流通。</li>
            <li><strong>程式：</strong>依機器面板與器械種類選擇（例如 134°C 或 121°C 程式）。</li>
            <li><strong>完成後：</strong>等乾燥程序結束再取出；濕的包裝視為未滅菌。</li>
            <li><strong>紀錄：</strong>每一鍋寫在滅菌紀錄表上，並依診所規定做生物指示劑測試。</li>
          </ul>
          <p class="warn">溫度、時間、加水與保養方式請以本診所機型的說明書為準，實際數值待確認後填入。</p>`
      },
      {
        id: 'sterile_4', title: '換診清潔', img: false, draft: true,
        body: `<p>每位病人離開後、下一位坐上診療椅之前：</p>`,
        checklist: [
          '吸唾管吸一杯清水沖洗管路',
          '手機與三用噴槍空轉沖水 20–30 秒',
          '取下用過的器械與拋棄式用品',
          '用消毒濕巾擦拭：燈把、扶手、檯面、控制面板、痰盆',
          '更換防護膜',
          '擺上下一位病人的器械盤'
        ]
      },
      {
        id: 'sterile_5', title: '針扎或割傷怎麼辦', img: false, draft: true,
        body: `
          <ol class="steps">
            <li>立即停止工作，脫掉手套。</li>
            <li>由傷口近心端往遠端輕擠出血，<strong>不要用嘴吸</strong>。</li>
            <li>用肥皂和大量清水沖洗傷口。</li>
            <li>馬上告知主管或醫師，記錄是哪位病人、什麼器械。</li>
            <li>依診所的扎傷通報流程處理後續檢查與追蹤。</li>
          </ol>
          <p class="warn">不要因為怕麻煩而隱瞞，越早處理越安全。</p>`
      }
    ]
  },

  {
    id: 'desk', name: '櫃台作業', icon: '💁',
    items: [
      {
        id: 'desk_1', title: '掛號報到', draft: true,
        body: `
          <ol class="steps">
            <li>問候病人，確認姓名與是否有預約。</li>
            <li>收健保卡（初診另需身分證件），插卡讀取並核對本人。</li>
            <li>初診請病人填寫基本資料表與病史，特別確認<strong>藥物過敏、慢性病、懷孕</strong>。</li>
            <li>在系統中完成掛號，告知大約等候時間。</li>
            <li>健保卡歸還病人或依診所流程保管。</li>
          </ol>`
      },
      {
        id: 'desk_2', title: '電話應對與約診', img: false, draft: true,
        body: `
          <ul class="info-list">
            <li><strong>接聽：</strong>響三聲內接起：「您好，○○牙醫診所，敝姓○，很高興為您服務。」</li>
            <li><strong>約診必問：</strong>姓名、電話、初診或複診、想看的醫師、主要問題（痛不痛、要做什麼）。</li>
            <li><strong>結束前：</strong>複述日期、時間、醫師，提醒攜帶健保卡。</li>
            <li><strong>急診（劇痛、腫、外傷）：</strong>先詢問醫師可否插診，不要直接拒絕。</li>
          </ul>
          <p class="tip"><strong>💡 不知道的問題：</strong>先說「我幫您確認一下」，不要自行回答治療相關問題。</p>`
      },
      {
        id: 'desk_3', title: '收費與結帳', img: false, draft: true,
        body: `
          <ul class="info-list">
            <li>依系統金額收取掛號費、部分負擔與自費項目。</li>
            <li>自費項目應事先讓病人知道並同意，金額有疑問先請醫師確認。</li>
            <li>開立收據，找零當面點清。</li>
            <li>預約下次回診時間，交給病人約診卡。</li>
          </ul>
          <p class="warn">收費標準與退費規定請依本診所公告為準，待確認後補上。</p>`
      }
    ]
  }
];

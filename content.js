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
   ===================================================================== */

const MANUAL = [
  {
    id: 'map', name: '環境配置', icon: '🗺️',
    items: [
      {
        id: 'map_1', title: '1F 環境配置與分機',
        body: `
          <div class="phone-header">電話分機</div>
          <ul class="map-list">
            <li><strong>1F 櫃台 (11-13)：</strong>掛號、約診、收費</li>
            <li><strong>後勤區 (14-16)：</strong>休息室、X光、諮詢</li>
          </ul>
          <table class="map-table">
            <thead><tr><th width="15%">冷氣</th><th width="35%">區域</th><th>色碼</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>櫃台</td><td>--</td></tr>
              <tr><td rowspan="2">2</td><td>X光室</td><td>--</td></tr>
              <tr><td>第7診</td><td><span class="dot dot-grey"></span>107 (灰)</td></tr>
            </tbody>
          </table>`
      },
      {
        id: 'map_2', title: '2F 環境配置與分機',
        body: `
          <div class="phone-header">電話分機</div>
          <ul class="map-list">
            <li><strong>2F 診間 (21-26)：</strong>各診療椅</li>
            <li><strong>後勤 (27-28)：</strong>消毒室、醫修</li>
          </ul>
          <table class="map-table">
            <thead><tr><th width="15%">冷氣</th><th width="35%">診別</th><th>色碼</th></tr></thead>
            <tbody>
              <tr><td>3</td><td>第1診</td><td><span class="dot dot-red"></span>201 (紅)</td></tr>
              <tr><td rowspan="2">4</td><td>第2診</td><td><span class="dot dot-green"></span>202 (綠)</td></tr>
              <tr><td>第3診</td><td><span class="dot dot-yellow"></span>203 (黃)</td></tr>
              <tr><td rowspan="2">5</td><td>第4診</td><td><span class="dot dot-orange"></span>204 (橘)</td></tr>
              <tr><td>第5診</td><td><span class="dot dot-blue"></span>205 (藍)</td></tr>
              <tr><td rowspan="2">6</td><td>第6診</td><td><span class="dot dot-purple"></span>206 (紫)</td></tr>
              <tr><td>消毒室</td><td><span class="dot dot-white"></span>(白)</td></tr>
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
          '打開空壓機、吸唾機（主機房）',
          '打開各診療椅電源總開關',
          '確認進氣壓力表在 3 ~ 4.5 kg',
          '每個水路（手機、三用噴槍）先放水沖 2 分鐘',
          '確認吸唾管有吸力（逆流閥有拉到底）',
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
          '每台診療椅吸唾管吸清水沖洗管路',
          '擦拭消毒診療椅、檯面、燈把',
          '清洗吸唾濾網（依每週排程）',
          '關閉各診療椅電源、進水與進氣總開關',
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
    id: 'chair', name: '診療椅操作', icon: '🦷',
    items: [
      {
        id: 'chair_1', title: '基本功能介紹',
        body: `
          <p>請對照圖片中的編號位置：</p>
          <ul class="info-list">
            <li><strong>1. 控制面板：</strong>操作椅位升降與記憶。</li>
            <li><strong>2. 電源總開關：</strong>每日開診前請確認開啟。</li>
            <li><strong>3. 氣壓調整：</strong>調整 H/P 出氣量。</li>
            <li><strong>4. 電動馬達：</strong>(選配) 慢速磨牙機。</li>
            <li><strong>5. FARO 頭燈：</strong>反射式 LED 手術燈。</li>
            <li><strong>6. 腳踏開關：</strong>控制手機運轉。</li>
          </ul>`
      },
      {
        id: 'chair_2', title: '控制面板操作',
        body: `
          <ul class="info-list">
            <li><strong>S1 / S2 (記憶鍵)：</strong>調整好位置後，長壓直到聽到「嗶」聲即記憶完成。</li>
            <li><strong>0 (復位鍵)：</strong>讓診療椅回到最低、椅背最直的狀態。</li>
            <li><strong>漱口鍵：</strong>椅背自動升起，再按一次會回到原治療位置。</li>
            <li><strong>杯水/痰盆：</strong>控制給水與沖洗痰盆。</li>
          </ul>`
      },
      {
        id: 'chair_3', title: '腳踏板操作',
        body: `
          <ul class="info-list">
            <li><strong>右邊踏板 (A)：</strong>僅供氣運轉 (無水)。</li>
            <li><strong>左邊踏板 (W)：</strong>有水有氣供應。</li>
          </ul>
          <p class="tip"><strong>💡 操作技巧：</strong>踩踏的深淺可控制轉速，輕踩為慢速，重踩為全速。</p>`
      },
      {
        id: 'chair_4', title: '底座腳控',
        body: `
          <p>當雙手皆有汙染或忙碌時，可用腳尖撥動底座開關：</p>
          <ul class="info-list">
            <li><strong>搖桿：</strong>上下控制升降，左右控制椅背傾斜。</li>
            <li><strong>按鍵：</strong>包含記憶位 S1、S2 及復位功能。</li>
          </ul>
          <p class="warn">請保持底座周圍淨空，避免椅子下降時壓壞物品。</p>`
      },
      {
        id: 'chair_5', title: '側邊旋鈕調整',
        body: `
          <ul class="info-list">
            <li><strong>水量調整：</strong>逆時針旋轉可變大，順時針變小。</li>
            <li><strong>氣量調整：</strong>通常設定好後不需頻繁更動。</li>
          </ul>
          <p class="tip"><strong>⚠️ 故障排除：</strong>若手機不出水，請優先檢查這裡的旋鈕是否被誤關。</p>`
      },
      {
        id: 'chair_6', title: '儀表板功能',
        body: `
          <ul class="info-list">
            <li><strong>1. 氣壓式煞車鈕：</strong>按住按鈕，醫師盤面即可自由移動高低；放開即鎖定。</li>
            <li><strong>2. 進氣壓力表：</strong>正常運作壓力應在 <strong>3kg ~ 4.5kg</strong> 之間。</li>
          </ul>`
      },
      {
        id: 'chair_7', title: 'FARO 手術燈',
        body: `
          <ul class="info-list">
            <li><strong>開關：</strong>手桿向左撥為亮，向右撥為暗。</li>
            <li><strong>模式切換：</strong>向左長壓 5 秒，聽到嗶嗶聲可切換模式。</li>
            <li><strong>消毒：</strong>兩側握柄可拆下，放入高溫高壓鍋消毒 (134°C)。</li>
          </ul>`
      },
      {
        id: 'chair_8', title: '電動馬達 (選配)',
        body: `
          <ul class="info-list">
            <li><strong>1:1：</strong>正常轉速模式。</li>
            <li><strong>1:5：</strong>加速模式 (紅標手機用)。</li>
            <li><strong>REV：</strong>反轉模式 (通常用於根管治療)。</li>
          </ul>
          <p class="tip"><strong>⚠️ 故障排除：</strong>若螢幕顯示錯誤代碼，請將主機「放回掛架」，等待幾秒後再次拿起，即可重置。</p>`
      },
      {
        id: 'chair_9', title: '重要保養：濾網',
        body: `
          <p>位於機身側蓋內部，請定期檢查：</p>
          <ul class="info-list">
            <li><strong>1. 吸唾濾網：</strong>建議每週拆下清洗 (逆時針旋開)。</li>
            <li><strong>2. 逆流閥 (標示8)：</strong>將閥門往上推，逆流約 20 秒清潔管路。</li>
          </ul>
          <p class="warn">完成後務必將閥門往下拉到底！若沒拉到底，吸唾管會沒有吸力。</p>`
      },
      {
        id: 'chair_10', title: '緊急處置：總開關',
        body: `
          <ul class="info-list">
            <li><strong>1. 進氣總開關</strong></li>
            <li><strong>2. 進水總開關</strong></li>
          </ul>
          <p class="warn">若發現診療椅有嚴重漏水、漏氣聲，或無法停止運作時，請立即關閉這兩個開關，並通知廠商維修。</p>`
      }
    ]
  },

  {
    id: 'instrument', name: '器械準備', icon: '🧰',
    items: [
      {
        id: 'instrument_1', title: '基本檢查盤', draft: true,
        body: `
          <p>每位病人都要準備，是所有治療盤的基礎。</p>
          <ul class="info-list">
            <li><strong>口鏡：</strong>觀察、拉開臉頰與舌頭。</li>
            <li><strong>探針：</strong>檢查蛀牙、牙齒表面。</li>
            <li><strong>鑷子：</strong>夾取棉捲、棉球。</li>
            <li><strong>其他：</strong>棉捲、紙杯、圍兜、吸唾管、三用噴槍頭。</li>
          </ul>
          <p class="tip"><strong>💡 擺放順序：</strong>由左到右依醫師使用順序排列，本診所慣例請向學姊確認。</p>`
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

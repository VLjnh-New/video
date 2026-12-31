/* VSUB_PRO_VFX_V6_CINEMA */
// Pro V6 Cinema Engine: Ufotable Bloom + Teal/Orange LUT + God Rays + Dutch-Angle Camera + 18 3D Chars + 14 3D Maps + 8 Combat Poses + 16 Sakuga Skills + Impact Frames
(function () {
  'use strict';
  if (window.__VSUB_PRO_VFX_V3__) return;
  window.__VSUB_PRO_VFX_V3__ = true;

  const TAG_CLEAN_RE = /\[\s*(?:vui|buồn|giận|ngạc nhiên|dịu dàng|bình thường|cười|thở dài|hắng giọng|hành động|hanh dong|skill\s*:[^\]]*)\s*\]/gi;
  const SKILL_RE = /\[\s*skill\s*:\s*([^\]]+)\]/gi;

  function cleanSubtitleText(s) {
    return String(s || '').replace(TAG_CLEAN_RE, '').replace(/\s{2,}/g, ' ').trim();
  }

  function normSkillKey(raw) {
    const t = String(raw || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();
    if (/doi chuong|clash|va cham|beam clash|doi dau/.test(t)) return 'doi_chuong';
    if (/lien hoan|judgement|cat khong gian|van kiem|chem lien/.test(t)) return 'lien_hoan_tram';
    if (/lanh dia|domain|ket gioi|trien khai|khong gian rieng/.test(t)) return 'lanh_dia';
    if (/sam|set|dien|thor|lightning|thunder|loi/.test(t)) return 'sam_set';
    if (/lua|rong|chay|hoa|fire|flame|dragon/.test(t)) return 'lua_rong';
    if (/kiem|chem|dao|slash|sword|blade|tram/.test(t)) return 'kiem_khi';
    if (/hao quang|khi|aura|bien hinh|suc manh|power|saiyan|boc phat/.test(t)) return 'hao_quang';
    if (/nang luong|plasma|tia|beam|chua|laser|kame|doom/.test(t)) return 'nang_luong';
    if (/ma phap|phep|vong tron|magic|arcane|strange|rune/.test(t)) return 'ma_phap';
    if (/bang|tuyet|dong|ice|frost/.test(t)) return 'bang_gia';
    if (/bong toi|hac am|am anh|void|shadow|dark/.test(t)) return 'bong_toi';
    if (/no|vu no|chan dong|explosion|boom|huy diet|doomsday/.test(t)) return 'vu_no';
    if (/toc do|lao|luot|speed|dash|flash|dich chuyen/.test(t)) return 'toc_do';
    if (/khien|giap|chan|shield|barrier|do don/.test(t)) return 'khien';
    if (/sao bang|vu tru|thien thach|meteor|cosmic|da vu tru/.test(t)) return 'sao_bang';
    return 'hao_quang';
  }

  function autoDetectSkillFromLine(raw) {
    const m = SKILL_RE.exec(String(raw || ''));
    SKILL_RE.lastIndex = 0;
    if (m && m[1]) return { key: normSkillKey(m[1]), label: m[1].trim(), explicit: true };
    const t = String(raw || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    if (/(doi chuong|hai luong|va cham)/.test(t)) return { key: 'doi_chuong', label: '', explicit: false };
    if (/(lien hoan|tram lien|hang tram nhat)/.test(t)) return { key: 'lien_hoan_tram', label: '', explicit: false };
    if (/(lanh dia|ket gioi|thau tom khong gian)/.test(t)) return { key: 'lanh_dia', label: '', explicit: false };
    if (/(sam set|tia set|giat dien|loi dinh)/.test(t)) return { key: 'sam_set', label: '', explicit: false };
    if (/(lua rong|bung chay|bien lua|hoa diem)/.test(t)) return { key: 'lua_rong', label: '', explicit: false };
    if (/(kiem khi|nhat chem|vung kiem|tram)/.test(t)) return { key: 'kiem_khi', label: '', explicit: false };
    if (/(doctor doom|doom|doomsday|phan dien|hac am|bong toi|am anh)/.test(t)) return { key: 'bong_toi', label: '', explicit: false };
    if (/(no tung|chan dong|huy diet|sup do|tan the)/.test(t)) return { key: 'vu_no', label: '', explicit: false };
    if (/(da vu tru|vu tru|khong gian|hanh tinh|thien ha)/.test(t)) return { key: 'sao_bang', label: '', explicit: false };
    if (/(ma phap|phep thuat|phu phep|chuyen dich)/.test(t)) return { key: 'ma_phap', label: '', explicit: false };
    if (/(lao toi|toc do|chop mat|ap sat)/.test(t)) return { key: 'toc_do', label: '', explicit: false };
    if (/(ky xao|hoanh trang|man nhan|bung no|suc manh|chien dau|avengers|sieu anh hung)/.test(t)) return { key: 'hao_quang', label: '', explicit: false };
    return null;
  }

  // =========================================================================
  // 1. ĐĂNG KÝ 8 ĐỘNG TÁC CHIẾN ĐẤU 3D THẬT VÀO CUCHI & CU_KHAC (dien_vien.js)
  // =========================================================================
  try {
    if (typeof CUCHI === 'object') {
      const S = Math.sin, C = Math.cos;
      // Tung chưởng / Bắn năng lượng: hai tay đẩy mạnh về trước + người lao tới + rung áp lực
      CUCHI['tung chiêu'] = (u) => {
        const k = Math.min(1, u * 4.5), vib = S(u * 38) * 0.015;
        return {
          T: [-0.14 + vib, 0.42 + vib, 0.44 + k * 0.14, -0.7, -0.5, -0.2],
          P: [0.14 - vib, 0.42 - vib, 0.44 + k * 0.14, 0.7, -0.5, -0.2],
          than: [0.18 * k, S(u * 12) * 0.04, 0],
          dau: [-0.08 * k, 0, 0],
          hong: 0.62
        };
      };
      // Vung kiếm / Chém uy lực: tay phải quét chéo góc rộng + xoay hông vai cực mượt
      CUCHI['vung kiếm'] = (u) => {
        const sw = S(u * 7.5), cw = C(u * 7.5);
        return {
          P: [0.32 * cw, 0.48 + 0.22 * sw, 0.36 + 0.16 * Math.abs(sw), 0.9, -0.4, -0.1],
          T: [-0.26, 0.26, 0.20, -0.9, -0.5, -0.2],
          than: [0.14, -0.34 * cw, 0.08 * sw],
          dau: [0.04, 0.18 * cw, 0],
          hong: 0.61
        };
      };
      // Liên hoàn đấm / Cận chiến tốc độ cao
      CUCHI['đấm'] = (u) => {
        const ph = S(u * 13);
        const rOut = Math.max(0, ph), lOut = Math.max(0, -ph);
        return {
          P: [0.18, 0.42 + rOut * 0.06, 0.22 + rOut * 0.34, 0.8, -0.5, -0.1],
          T: [-0.18, 0.42 + lOut * 0.06, 0.22 + lOut * 0.34, -0.8, -0.5, -0.1],
          than: [0.16, ph * 0.28, -ph * 0.06],
          hong: 0.60
        };
      };
      // Bay lơ lửng kiểu Doctor Doom / Gojo / Thần linh
      CUCHI['bay lên'] = (u) => ({
        y: 0.34 + 0.09 * S(u * 3.2),
        T: [-0.34, 0.44 + 0.04 * S(u * 3), 0.24, -0.95, -0.3, -0.1],
        P: [0.34, 0.44 + 0.04 * S(u * 3 + 1), 0.24, 0.95, -0.3, -0.1],
        than: [-0.08, 0.06 * S(u * 1.8), 0],
        dau: [0.06, 0, 0],
        hong: 0.68
      });
      // Tụ khí / Gồng bộc phát hào quang
      CUCHI['tụ khí'] = (u) => {
        const burst = u > 0.7 ? 1 : 0, vib = S(u * 42) * 0.014;
        return {
          T: [burst ? -0.36 : -0.14 + vib, burst ? 0.48 : 0.32, burst ? 0.22 : 0.30, -0.9, -0.4, -0.1],
          P: [burst ? 0.36 : 0.14 - vib, burst ? 0.48 : 0.32, burst ? 0.22 : 0.30, 0.9, -0.4, -0.1],
          than: [burst ? -0.14 : 0.20, 0, 0],
          dau: [burst ? -0.22 : 0.14, 0, 0],
          hong: burst ? 0.68 : 0.56,
          y: burst ? 0.16 : 0
        };
      };
      // Đỡ đòn / Dựng khiên
      CUCHI['đỡ đòn'] = (u) => ({
        T: [-0.05, 0.48, 0.36, -0.6, -0.6, 0.1],
        P: [0.05, 0.50, 0.38, 0.6, -0.6, 0.1],
        than: [-0.08, -0.18, 0],
        hong: 0.60
      });
      // Bị đánh bật lùi
      CUCHI['bị đánh'] = (u) => {
        const r = Math.exp(-u * 2.5);
        return {
          T: [-0.36, 0.48, 0.10, -0.9, -0.2, 0.2],
          P: [0.36, 0.52, 0.08, 0.9, -0.2, 0.2],
          than: [-0.32 * r - 0.08, 0.16 * r, -0.12 * r],
          dau: [-0.24 * r, 0.15 * r, 0],
          hz: -0.26 * r,
          hong: 0.60
        };
      };
      // Kết ấn / Triệu hồi Lãnh Địa / Ma Pháp
      CUCHI['triệu hồi'] = (u) => {
        const lift = Math.min(1, u * 1.8);
        return {
          T: [-0.06, 0.42 + lift * 0.18, 0.36, -0.7, -0.5, 0],
          P: [0.06, 0.42 + lift * 0.18, 0.36, 0.7, -0.5, 0],
          than: [-0.05 * lift, 0, 0],
          dau: [-0.10 * lift, 0, 0],
          y: 0.10 * lift,
          phep: 1
        };
      };
      if (typeof CU_KHAC === 'object') {
        CU_KHAC['tung chiêu'] = ['bắn chưởng', 'tung skill', 'ra đòn', 'phóng năng lượng', 'đối chưởng'];
        CU_KHAC['vung kiếm'] = ['chém', 'rút kiếm', 'kiếm khí', 'liên hoàn trảm', 'tấn công'];
        CU_KHAC['đấm'] = ['đấm nhau', 'đánh nhau', 'giao chiến', 'cận chiến', 'lao vào đánh'];
        CU_KHAC['bay lên'] = ['lơ lửng', 'bay', 'giáng lâm', 'đáp xuống'];
        CU_KHAC['tụ khí'] = ['gồng sức', 'bộc phát', 'hào quang', 'biến hình', 'nổi giận'];
        CU_KHAC['đỡ đòn'] = ['dựng khiên', 'phòng thủ', 'chặn đòn'];
        CU_KHAC['bị đánh'] = ['trúng đòn', 'văng ra', 'bật lùi', 'gục'];
        CU_KHAC['triệu hồi'] = ['kết ấn', 'lãnh địa', 'triển khai', 'ma pháp'];
      }
    }
  } catch (e) {
    console.warn('[vsub_pro_vfx] CUCHI warn:', e);
  }

  // =========================================================================
  // 2. ĐĂNG KÝ 18 NHÂN VẬT 3D KHO MỞ RỘNG (tự định nghĩa V() độc lập, KHÔNG phụ thuộc block-scope trong vai.js!)
  // =========================================================================
  try {
    if (typeof VAI === 'object') {
      const _defDa = ['#fac299', '#b87075'];
      const _defDen = ['#281d24', '#110d18'];
      const V = (id, ten, goi, o) => {
        VAI[id] = {
          ...(VAI[id] || {}),
          id, ten, goi,
          da: _defDa,
          toc_: _defDen,
          co: ['#d8dcdc', '#8a929e'],
          giay: ['#4a4458', '#221e2b'],
          quan: ['#3a3f5a', '#1b1e30'],
          ...o
        };
      };
      V('doom', 'Doctor Doom', [
        'doctor doom', 'doom', 'phan dien', 'phản diện', 'ac nhan', 'ác nhân',
        'ma vuong', 'ma vương', 'chua te', 'chúa tể', 'bong toi', 'bóng tối',
        'thanos', 'loki', 'trùm cuối', 'trum cuoi', 'đại phản diện', 'robert downey', 'sukuna'
      ], {
        toc: 4, bang: 0, taydai: 1,
        toc_: ['#12261c', '#07120c'],
        da: ['#b8c2c8', '#526068'],
        ao: ['#0f5434', '#072a1a'],
        aoK: 'giap_doom',
        vay: 0.44,
        quan: ['#1d262b', '#0d1216'],
        giay: ['#2a343b', '#12181c'],
        giong: 'Thanh Bình',
        sc: 1.10,
        mat: { mep: '#223028' }
      });

      V('ironman', 'Siêu anh hùng', [
        'iron man', 'nguoi sat', 'người sắt', 'sieu anh hung', 'siêu anh hùng',
        'avenger', 'avengers', 'anh hung', 'anh hùng', 'marvel', 'chien giap', 'chiến giáp',
        'captain', 'spider', 'hero', 'tony'
      ], {
        toc: 0, taydai: 1,
        toc_: ['#2b1d18', '#140c0a'],
        ao: ['#b81d24', '#6b0f14'],
        aoK: 'giap_hero',
        quan: ['#8f1820', '#4a0c10'],
        giay: ['#d4a438', '#7a5a18'],
        giong: 'Hải Đăng',
        sc: 1.06
      });

      V('than_sam', 'Chiến binh Thần Sấm', [
        'than sam', 'thần sấm', 'thor', 'chien binh', 'chiến binh', 'dung si', 'dũng sĩ',
        'ky si', 'kỵ sĩ', 'tuong quan', 'tướng quân'
      ], {
        toc: 2, taydai: 1,
        toc_: ['#d8b25a', '#7c5d20'],
        ao: ['#252c3d', '#111520'],
        aoK: 'giap_sam',
        vay: 0.34,
        quan: ['#1a1f2e', '#0c0f18'],
        giay: ['#3a2a20', '#1c120d'],
        giong: 'Phạm Tuyên',
        sc: 1.09
      });

      V('tu_tien', 'Kiếm sĩ Tu Tiên', [
        'tu tien', 'tu tiên', 'kiem si', 'kiếm sĩ', 'dai hiep', 'đại hiệp',
        'tien de', 'tiên đế', 'tong chu', 'tông chủ', 'tu si', 'tu sĩ', 'hiep khach', 'hiệp khách', 'gojo', 'jinwoo'
      ], {
        toc: 2, taydai: 1,
        toc_: ['#181c2e', '#0a0c18'],
        ao: ['#e8f2ff', '#8fb4dc'],
        aoK: 'ao_tien',
        vay: 0.44,
        quan: ['#263a5c', '#121d33'],
        giay: ['#2a3c5c', '#141e30'],
        giong: 'Quốc Tuấn',
        sc: 1.05
      });

      V('sat_thu', 'Sát thủ Bóng Đêm', [
        'sat thu', 'sát thủ', 'ninja', 'bong dem', 'bóng đêm', 'thich khach', 'thích khách', 'batman', 'shadow'
      ], {
        toc: 0, taydai: 1,
        toc_: ['#14161e', '#07080d'],
        ao: ['#1b1e29', '#0b0d14'],
        aoK: 'sat_thu',
        vay: 0.26,
        quan: ['#141722', '#080a10'],
        giay: ['#1f2430', '#0c0e14'],
        giong: 'Xuân Vĩnh',
        sc: 1.04
      });

      V('phap_su', 'Pháp sư Tối Thượng', [
        'phap su', 'pháp sư', 'doctor strange', 'strange', 'ma phap', 'ma pháp', 'phu thuy', 'phù thủy'
      ], {
        toc: 0, taydai: 1,
        toc_: ['#2c2838', '#14121c'],
        ao: ['#1f3a75', '#0e1d40'],
        aoK: 'phap_su',
        vay: 0.42,
        quan: ['#192544', '#0b1124'],
        giay: ['#3a261e', '#1a100c'],
        giong: 'Thiền Tâm Đức',
        sc: 1.05,
        mat: { mep: '#221c28' }
      });

      V('nu_chien_binh', 'Nữ Chiến Binh', [
        'nu chien binh', 'nữ chiến binh', 'nu anh hung', 'nữ anh hùng', 'tien nu', 'tiên nữ',
        'nu sat thu', 'nữ sát thủ', 'wanda', 'scarlet', 'black widow', 'nu chinh', 'nữ chính'
      ], {
        toc: 2, nu: 1, taydai: 1,
        toc_: ['#7a1f2b', '#380c12'],
        ao: ['#22273a', '#10131f'],
        aoK: 'giap_nu',
        vay: 0.28,
        quan: ['#181c2c', '#0b0d16'],
        giay: ['#b8283a', '#5a101a'],
        giong: 'Trúc Ly',
        sc: 0.96,
        mat: { nu: 1 }
      });

      V('cyborg', 'Cyborg Tương Lai', [
        'cyborg', 'robot', 'nguoi may', 'người máy', 'cyberpunk', 'ai', 'tuong lai', 'tương lai'
      ], {
        toc: 0, taydai: 1,
        toc_: ['#28d8f0', '#0c5c70'],
        da: ['#cfd9e2', '#6e7e8c'],
        ao: ['#1d2838', '#0d131c'],
        aoK: 'cyborg',
        quan: ['#16202e', '#0a0f18'],
        giay: ['#243447', '#101822'],
        giong: 'Minh Đức',
        sc: 1.06
      });

      // === +10 NHÂN VẬT KHO 3D MỞ RỘNG (Tận Thế, Tu Tiên Ma Tôn, Học Đường, Tổng Tài, Công An, Linh Dị) ===
      V('linh_tan_the', 'Chiến Binh Tận Thế', [
        'tan the', 'tận thế', 'sinh ton', 'sinh tồn', 'linh tan the', 'thợ săn zombie', 'tho san', 'chien binh tan the', 'survivor', 'biet doi'
      ], {
        toc: 0, taydai: 1,
        toc_: ['#262320', '#110f0d'],
        ao: ['#4a4235', '#242018'],
        aoK: 'tan_the',
        vay: 0.24,
        quan: ['#2e2a24', '#161411'],
        giay: ['#211c17', '#0e0b09'],
        giong: 'Hải Đăng',
        sc: 1.07
      });

      V('zombie_boss', 'Chúa Tể Xác Sống', [
        'zombie', 'xac song', 'xác sống', 'tang thi', 'tang thi vuong', 'tang thi chua', 'quai vat', 'quái vật', 'bien di', 'biến dị', 'quai di'
      ], {
        toc: 4, taydai: 1,
        toc_: ['#1b291e', '#0a120c'],
        da: ['#7da37e', '#3a543c'],
        ao: ['#2c222e', '#140f16'],
        aoK: 'zombie_boss',
        quan: ['#1f1c24', '#0e0c12'],
        giay: ['#1b181f', '#0a080d'],
        giong: 'Thanh Bình',
        sc: 1.12,
        mat: { mep: '#3b1525' }
      });

      V('ma_ton', 'Ma Tôn Huyết Ảnh', [
        'ma ton', 'ma tôn', 'huyet ma', 'huyết ma', 'ma dao', 'ma đạo', 'yeu vuong', 'yêu vương', 'huyet de', 'huyết đế', 'ta tu'
      ], {
        toc: 2, taydai: 1,
        toc_: ['#e2e8f0', '#64748b'],
        ao: ['#2b0d14', '#120508'],
        aoK: 'ma_ton',
        vay: 0.46,
        quan: ['#1c090e', '#0a0305'],
        giay: ['#291015', '#100507'],
        giong: 'Phạm Tuyên',
        sc: 1.09
      });

      V('tien_nu', 'Tiên Nữ Thánh Tông', [
        'tien nu', 'tiên nữ', 'thanh nu', 'thánh nữ', 'nu tu tien', 'nữ tu tiên', 'su ty', 'sư tỷ', 'su muoi', 'sư muội', 'ngoc nu'
      ], {
        toc: 2, nu: 1, taydai: 1,
        toc_: ['#1a2038', '#0a0d1a'],
        ao: ['#e0f7f4', '#7cc7be'],
        aoK: 'tien_nu',
        vay: 0.50,
        quan: ['#bae6fd', '#60a5fa'],
        giay: ['#f1f5f9', '#94a3b8'],
        giong: 'Ngọc Huyền',
        sc: 0.96,
        mat: { nu: 1 }
      });

      V('tong_tai', 'Tổng Tài Hào Môn', [
        'tong tai', 'tổng tài', 'chu tich', 'chủ tịch', 'giam doc', 'giám đốc', 'hao mon', 'hào môn', 'dai gia', 'đại gia', 'ceo', 'doanh nhan'
      ], {
        toc: 0, taydai: 1,
        toc_: ['#18181b', '#09090b'],
        ao: ['#14161f', '#07080c'],
        aoK: 'vest_vip',
        quan: ['#11131a', '#050608'],
        giay: ['#1f1c18', '#0c0a08'],
        giong: 'Minh Đức',
        sc: 1.07
      });

      V('nu_tong_tai', 'Nữ Tổng Tài / Tiểu Thư', [
        'nu tong tai', 'nữ tổng tài', 'tieu thu', 'tiểu thư', 'thien kim', 'thiên kim', 'nu giam doc', 'phu nhan', 'phú nhân'
      ], {
        toc: 2, nu: 1, taydai: 1,
        toc_: ['#3b1f18', '#1a0c08'],
        ao: ['#f8fafc', '#cbd5e1'],
        aoK: 'nu_vip',
        vay: 0.30,
        quan: ['#1e293b', '#0f172a'],
        giay: ['#991b1b', '#450a0a'],
        giong: 'Quỳnh Anh',
        sc: 0.96,
        mat: { nu: 1 }
      });

      V('nam_hoc_sinh', 'Nam Học Sinh Học Đường', [
        'hoc sinh nam', 'học sinh nam', 'nam sinh', 'hoc sinh moi', 'học sinh mới', 'hoc sinh chuyen truong', 'cao thu hoc duong', 'hoc duong'
      ], {
        toc: 0, taydai: 1,
        toc_: ['#1c1917', '#0c0a09'],
        ao: ['#f8fafc', '#cbd5e1'],
        aoK: 'hoc_sinh_nam',
        quan: ['#1e293b', '#0f172a'],
        giay: ['#f1f5f9', '#64748b'],
        giong: 'Quốc Tuấn',
        sc: 1.02
      });

      V('nu_hoc_sinh', 'Nữ Lớp Trưởng Học Đường', [
        'lop truong', 'lớp trưởng', 'nu sinh', 'nữ sinh', 'hoc sinh nu', 'học sinh nữ', 'ban nu hoc duong'
      ], {
        toc: 2, nu: 1, taydai: 1,
        toc_: ['#271c19', '#100a08'],
        ao: ['#f8fafc', '#cbd5e1'],
        aoK: 'hoc_sinh_nu',
        vay: 0.30,
        quan: ['#1e3a5f', '#0f1d33'],
        giay: ['#292524', '#100e0d'],
        giong: 'Trúc Ly',
        sc: 0.95,
        mat: { nu: 1 }
      });

      V('cong_an', 'Công An / Đặc Nhiệm', [
        'cong an', 'công an', 'canh sat', 'cảnh sát', 'dac nhiem', 'đặc nhiệm', 'quan doi', 'quân đội', 'thanh tra', 'doi truong'
      ], {
        toc: 0, taydai: 1,
        toc_: ['#18181b', '#09090b'],
        ao: ['#2d4a36', '#16261b'],
        aoK: 'cong_an',
        quan: ['#243b2b', '#101d14'],
        giay: ['#18181b', '#09090b'],
        giong: 'Xuân Vĩnh',
        sc: 1.07
      });

      V('dao_si', 'Đạo Sĩ Trừ Tà Linh Dị', [
        'dao si', 'đạo sĩ', 'thay phap', 'thầy pháp', 'tru ta', 'trừ tà', 'linh di', 'linh dị', 'phong thuy', 'am duong su', 'âm dương sư'
      ], {
        toc: 2, taydai: 1,
        toc_: ['#1f2937', '#0a0f18'],
        ao: ['#d97706', '#78350f'],
        aoK: 'dao_si',
        vay: 0.44,
        quan: ['#1f2937', '#0f172a'],
        giay: ['#292524', '#12100e'],
        giong: 'Thiền Tâm Đức',
        sc: 1.05
      });
    }
  } catch (e) {
    console.warn('[vsub_pro_vfx] VAI register warn:', e);
  }

  // Texture áo giáp/áo choàng 2048x1024 sắc nét (truy cập trực tiếp lexical VAI, KHÔNG dùng window.VAI!)
  if (typeof aoCua === 'function' && typeof cvs === 'function') {
    const _origAoCua = aoCua;
    const _PRO_AO = {};
    window.aoCua = function (id) {
      const v = (typeof VAI !== 'undefined' && VAI[id]) || {};
      const k = v.aoK || '';
      if (!/^(giap_doom|giap_hero|giap_sam|ao_tien|sat_thu|phap_su|giap_nu|cyborg|tan_the|zombie_boss|ma_ton|tien_nu|vest_vip|nu_vip|hoc_sinh_nam|hoc_sinh_nu|cong_an|dao_si)$/.test(k)) {
        return _origAoCua(id);
      }
      if (_PRO_AO[k]) return _PRO_AO[k];
      const c = cvs(2048, 1024), g = c.getContext('2d');
      g.save();
      if (k === 'giap_doom') {
        g.fillStyle = '#0c442b'; g.fillRect(0, 0, 2048, 1024);
        g.fillStyle = '#6f7c85'; g.beginPath(); g.roundRect(265, 165, 494, 525, 44); g.fill();
        g.strokeStyle = '#1b262c'; g.lineWidth = 14; g.stroke();
        // Hoa văn rãnh giáp thép
        g.strokeStyle = '#33414a'; g.lineWidth = 10;
        g.beginPath(); g.moveTo(512, 180); g.lineTo(512, 680); g.moveTo(280, 380); g.lineTo(744, 380); g.stroke();
        for (const x of [348, 676]) {
          g.fillStyle = '#e5b84b'; g.beginPath(); g.arc(x, 222, 44, 0, 7); g.fill();
          g.lineWidth = 8; g.strokeStyle = '#4a3210'; g.stroke();
        }
        g.strokeStyle = '#e5b84b'; g.lineWidth = 14;
        g.beginPath(); g.moveTo(392, 222); g.quadraticCurveTo(512, 298, 632, 222); g.stroke();
        const grd = g.createRadialGradient(512, 420, 12, 512, 420, 130);
        grd.addColorStop(0, '#a7f3d0'); grd.addColorStop(0.35, '#10b981'); grd.addColorStop(1, 'rgba(16,185,129,0)');
        g.fillStyle = grd; g.fillRect(350, 270, 324, 300);
        g.fillStyle = '#1a2228'; g.fillRect(150, 695, 724, 92);
        g.fillStyle = '#d4a644'; g.fillRect(452, 688, 120, 106);
      } else if (k === 'giap_hero') {
        g.fillStyle = '#a81820'; g.fillRect(0, 0, 2048, 1024);
        g.fillStyle = '#e0b03c';
        g.beginPath(); g.moveTo(255, 135); g.lineTo(769, 135); g.lineTo(680, 445); g.lineTo(344, 445); g.closePath(); g.fill();
        g.strokeStyle = '#3a0a0e'; g.lineWidth = 12; g.stroke();
        g.fillStyle = '#202630'; g.fillRect(340, 460, 344, 240);
        const ag = g.createRadialGradient(512, 338, 10, 512, 338, 120);
        ag.addColorStop(0, '#ffffff'); ag.addColorStop(0.35, '#38bdf8'); ag.addColorStop(1, 'rgba(56,189,248,0)');
        g.fillStyle = ag; g.beginPath(); g.arc(512, 338, 120, 0, 7); g.fill();
        g.fillStyle = '#e0f7ff'; g.beginPath(); g.arc(512, 338, 40, 0, 7); g.fill();
        g.strokeStyle = '#0284c7'; g.lineWidth = 10; g.stroke();
      } else if (k === 'giap_sam') {
        g.fillStyle = '#1f2636'; g.fillRect(0, 0, 2048, 1024);
        for (const [x, y] of [[370, 260], [654, 260], [385, 440], [639, 440], [410, 610], [614, 610]]) {
          g.fillStyle = '#b9d4ee'; g.beginPath(); g.arc(x, y, 48, 0, 7); g.fill();
          g.strokeStyle = '#38bdf8'; g.lineWidth = 9; g.stroke();
        }
        g.fillStyle = '#b91c1c'; g.fillRect(150, 700, 724, 84);
      } else if (k === 'ao_tien') {
        g.fillStyle = '#eef5ff'; g.fillRect(0, 0, 2048, 1024);
        g.strokeStyle = '#2563eb'; g.lineWidth = 42;
        g.beginPath(); g.moveTo(310, 80); g.lineTo(660, 560); g.moveTo(714, 80); g.lineTo(480, 380); g.stroke();
        g.strokeStyle = '#f59e0b'; g.lineWidth = 10;
        g.beginPath(); g.moveTo(310, 80); g.lineTo(660, 560); g.stroke();
        g.fillStyle = '#1e3a8a'; g.fillRect(150, 690, 724, 96);
        g.fillStyle = '#fbbf24'; g.beginPath(); g.arc(512, 738, 42, 0, 7); g.fill();
      } else if (k === 'sat_thu') {
        g.fillStyle = '#12151e'; g.fillRect(0, 0, 2048, 1024);
        g.fillStyle = '#b91c1c'; g.fillRect(220, 100, 584, 120);
        g.strokeStyle = '#475569'; g.lineWidth = 34;
        g.beginPath(); g.moveTo(280, 150); g.lineTo(740, 760); g.moveTo(740, 150); g.lineTo(280, 760); g.stroke();
      } else if (k === 'phap_su') {
        g.fillStyle = '#182e5c'; g.fillRect(0, 0, 2048, 1024);
        g.strokeStyle = '#b91c1c'; g.lineWidth = 54;
        g.beginPath(); g.moveTo(260, 100); g.lineTo(720, 720); g.stroke();
        const eg = g.createRadialGradient(512, 310, 8, 512, 310, 90);
        eg.addColorStop(0, '#fef08a'); eg.addColorStop(0.5, '#10b981'); eg.addColorStop(1, 'rgba(16,185,129,0)');
        g.fillStyle = eg; g.beginPath(); g.arc(512, 310, 90, 0, 7); g.fill();
        g.strokeStyle = '#f59e0b'; g.lineWidth = 10; g.beginPath(); g.ellipse(512, 310, 48, 28, 0, 0, 7); g.stroke();
      } else if (k === 'giap_nu') {
        g.fillStyle = '#1e2236'; g.fillRect(0, 0, 2048, 1024);
        g.strokeStyle = '#f43f5e'; g.lineWidth = 24;
        g.beginPath(); g.moveTo(310, 180); g.lineTo(512, 560); g.lineTo(714, 180); g.stroke();
        g.fillStyle = '#f59e0b'; g.fillRect(180, 690, 664, 72);
      } else if (k === 'cyborg') {
        g.fillStyle = '#17202e'; g.fillRect(0, 0, 2048, 1024);
        g.strokeStyle = '#22d3ee'; g.lineWidth = 12;
        for (const y of [240, 380, 520, 660]) {
          g.beginPath(); g.moveTo(260, y); g.lineTo(764, y); g.stroke();
        }
        g.fillStyle = '#22d3ee'; g.beginPath(); g.arc(512, 380, 48, 0, 7); g.fill();
      } else if (k === 'tan_the') {
        g.fillStyle = '#3f382e'; g.fillRect(0, 0, 2048, 1024);
        g.fillStyle = '#5c4b37'; g.fillRect(240, 180, 544, 480);
        g.strokeStyle = '#92400e'; g.lineWidth = 28;
        g.beginPath(); g.moveTo(240, 160); g.lineTo(780, 720); g.stroke();
        g.fillStyle = '#f59e0b'; g.fillRect(460, 420, 104, 52);
        g.fillStyle = '#1f2937'; g.fillRect(150, 680, 724, 96);
      } else if (k === 'zombie_boss') {
        g.fillStyle = '#241b29'; g.fillRect(0, 0, 2048, 1024);
        g.strokeStyle = '#a855f7'; g.lineWidth = 16;
        for (let i = 0; i < 6; i++) {
          g.beginPath(); g.moveTo(280 + i * 90, 160); g.lineTo(310 + i * 82, 720); g.stroke();
        }
        const zg = g.createRadialGradient(512, 410, 10, 512, 410, 120);
        zg.addColorStop(0, '#c084fc'); zg.addColorStop(0.5, '#7e22ce'); zg.addColorStop(1, 'rgba(126,34,206,0)');
        g.fillStyle = zg; g.beginPath(); g.arc(512, 410, 120, 0, 7); g.fill();
      } else if (k === 'ma_ton') {
        g.fillStyle = '#1f080e'; g.fillRect(0, 0, 2048, 1024);
        g.strokeStyle = '#dc2626'; g.lineWidth = 36;
        g.beginPath(); g.moveTo(280, 90); g.lineTo(720, 680); g.moveTo(744, 90); g.lineTo(304, 680); g.stroke();
        g.fillStyle = '#991b1b'; g.fillRect(150, 690, 724, 96);
        g.fillStyle = '#fbbf24'; g.beginPath(); g.arc(512, 738, 40, 0, 7); g.fill();
      } else if (k === 'tien_nu') {
        g.fillStyle = '#ecfeff'; g.fillRect(0, 0, 2048, 1024);
        g.strokeStyle = '#14b8a6'; g.lineWidth = 34;
        g.beginPath(); g.moveTo(300, 90); g.lineTo(660, 580); g.moveTo(724, 90); g.lineTo(440, 440); g.stroke();
        g.fillStyle = '#2dd4bf'; g.fillRect(160, 685, 704, 84);
        g.fillStyle = '#fef08a'; g.beginPath(); g.arc(512, 727, 36, 0, 7); g.fill();
      } else if (k === 'vest_vip') {
        g.fillStyle = '#12151f'; g.fillRect(0, 0, 2048, 1024);
        g.fillStyle = '#f8fafc';
        g.beginPath(); g.moveTo(410, 80); g.lineTo(614, 80); g.lineTo(512, 460); g.closePath(); g.fill();
        g.fillStyle = '#991b1b';
        g.beginPath(); g.moveTo(494, 110); g.lineTo(530, 110); g.lineTo(540, 420); g.lineTo(512, 470); g.lineTo(484, 420); g.closePath(); g.fill();
        g.fillStyle = '#eab308'; g.fillRect(580, 270, 68, 16);
      } else if (k === 'nu_vip') {
        g.fillStyle = '#f8fafc'; g.fillRect(0, 0, 2048, 1024);
        g.strokeStyle = '#d4a644'; g.lineWidth = 22;
        g.beginPath(); g.moveTo(380, 90); g.lineTo(512, 480); g.lineTo(644, 90); g.stroke();
        g.fillStyle = '#1e293b'; g.fillRect(180, 695, 664, 68);
        g.fillStyle = '#eab308'; g.fillRect(464, 690, 96, 78);
      } else if (k === 'hoc_sinh_nam') {
        g.fillStyle = '#f8fafc'; g.fillRect(0, 0, 2048, 1024);
        g.fillStyle = '#1d4ed8';
        g.beginPath(); g.moveTo(490, 110); g.lineTo(534, 110); g.lineTo(544, 440); g.lineTo(512, 490); g.lineTo(480, 440); g.closePath(); g.fill();
        g.fillStyle = '#1e293b'; g.fillRect(220, 130, 150, 560); g.fillRect(654, 130, 150, 560);
        g.fillStyle = '#e2e8f0'; g.fillRect(590, 260, 54, 18);
      } else if (k === 'hoc_sinh_nu') {
        g.fillStyle = '#f8fafc'; g.fillRect(0, 0, 2048, 1024);
        g.fillStyle = '#1e3a8a'; g.fillRect(240, 80, 544, 175);
        g.fillStyle = '#e11d48';
        g.beginPath(); g.moveTo(450, 220); g.lineTo(574, 220); g.lineTo(512, 340); g.closePath(); g.fill();
        g.fillStyle = '#1e3a8a'; g.fillRect(180, 690, 664, 80);
      } else if (k === 'cong_an') {
        g.fillStyle = '#2d4a36'; g.fillRect(0, 0, 2048, 1024);
        g.fillStyle = '#b91c1c'; g.fillRect(260, 100, 140, 46); g.fillRect(624, 100, 140, 46);
        g.fillStyle = '#facc15'; g.beginPath(); g.arc(600, 270, 32, 0, 7); g.fill();
        g.fillStyle = '#142419'; g.fillRect(150, 690, 724, 92);
        g.fillStyle = '#facc15'; g.fillRect(462, 686, 100, 100);
      } else if (k === 'dao_si') {
        g.fillStyle = '#d97706'; g.fillRect(0, 0, 2048, 1024);
        g.strokeStyle = '#111827'; g.lineWidth = 44;
        g.beginPath(); g.moveTo(290, 80); g.lineTo(680, 610); g.moveTo(734, 80); g.lineTo(440, 460); g.stroke();
        g.strokeStyle = '#fef08a'; g.lineWidth = 12;
        g.beginPath(); g.arc(512, 410, 96, 0, 7); g.stroke();
        g.fillStyle = '#111827'; g.fillRect(150, 690, 724, 96);
      }
      g.restore();
      return _PRO_AO[k] = c;
    };
  }

  // =========================================================================
  // 3. 6 BỐI CẢNH 3D HÀNH ĐỘNG ĐIỆN ẢNH
  // =========================================================================
  try {
    if (typeof KHO === 'object' && typeof NOI_ === 'object') {
      KHO.chien_truong = {
        ten: 'Chiến trường đổ nát', kenh: 'hanhdong', buoi: ['dem'], ngoaiTroi: 1, toi: 1,
        den: [0.4, 3.8, 1.5], sang: 1.85, troi: 1, loc: 'dem', nui: 1,
        cam: { y: 1.38, z: -1.1 }, hat: ['bui'],
        quang: [[0.0, 2.2, 5.5, 2.8, '245,80,45', 0.50], [-1.8, 1.6, 4.2, 1.6, '16,220,140', 0.40]],
        dung(L) {
          L.hop(-8, -0.2, -2, 8, 0, 14, '#16121e');
          for (const [x, z, h, w] of [[-2.4, 4.6, 3.2, 0.55], [2.5, 5.0, 2.6, 0.5], [-1.6, 7.2, 4.2, 0.7], [1.9, 7.8, 3.6, 0.65]]) {
            L.hop(x - w, 0, z - w, x + w, h, z + w, '#272132');
            L.hop(x - w * 1.1, 0, z - w * 1.1, x + w * 1.1, 0.35, z + w * 1.1, '#3b3248');
          }
          L.hop(-0.18, 0.01, 2.0, 0.18, 0.03, 9.5, '#ff5232', 6);
          L.hop(-2.4, 0.01, 5.6, 2.4, 0.03, 5.9, '#10b981', 6);
        }
      };
      NOI_.chien_truong = ['chien truong', 'chiến trường', 'do nat', 'đổ nát', 'tan the', 'tận thế', 'doomsday', 'huy diet', 'hủy diệt', 'chien tranh', 'chiến tranh', 'phe tich', 'phế tích'];

      KHO.cung_hac_am = {
        ten: 'Cung điện Hắc Ám', kenh: 'hanhdong', buoi: ['dem'], toi: 1,
        den: [0.0, 3.4, 2.2], sang: 1.9, troi: 0, loc: 'dem', nui: 0,
        cam: { y: 1.42 }, hat: ['bui'],
        quang: [[0.0, 2.4, 5.2, 2.4, '16,185,129', 0.55], [-2.1, 2.1, 4.2, 1.2, '16,185,129', 0.45], [2.1, 2.1, 4.2, 1.2, '16,185,129', 0.45]],
        dung(L) {
          if (typeof phongHop === 'function') phongHop(L, { x: 3.4, z: 6.5, h: 4.2, t: '#10131d', s: '#0b0e16', sm: 0 });
          else L.hop(-4, -0.1, -1, 4, 0, 8, '#0e121a');
          L.hop(-0.75, 0.01, 0.5, 0.75, 0.025, 5.8, '#0f5132');
          L.hop(-0.82, 0.01, 0.5, -0.75, 0.028, 5.8, '#d4a644', 6);
          L.hop(0.75, 0.01, 0.5, 0.82, 0.028, 5.8, '#d4a644', 6);
          L.hop(-1.2, 0, 4.6, 1.2, 0.4, 6.2, '#1f2633');
          L.hop(-0.55, 0.4, 5.2, 0.55, 2.4, 5.8, '#283142');
          for (const x of [-2.4, 2.4]) {
            for (const z of [3.2, 5.4]) {
              L.hop(x - 0.28, 0, z - 0.28, x + 0.28, 4.0, z + 0.28, '#1d2432');
              L.hop(x - 0.12, 2.2, z - 0.34, x + 0.12, 2.7, z - 0.28, '#34d399', 6);
            }
          }
        }
      };
      NOI_.cung_hac_am = ['cung dien hac am', 'cung điện hắc ám', 'ngai vang', 'ngai vàng', 'lau dai', 'lâu đài', 'ma gioi', 'ma giới', 'bong toi', 'bóng tối', 'latveria', 'phong toi'];

      KHO.vu_tru = {
        ten: 'Đa vũ trụ / Không gian', kenh: 'hanhdong', buoi: ['dem'], ngoaiTroi: 1, toi: 1,
        den: [0.2, 3.6, 1.2], sang: 2.0, troi: 1, loc: 'dem', nui: 0,
        cam: { y: 1.38 }, hat: ['bui'],
        quang: [[0.0, 2.5, 6.0, 3.2, '56,189,248', 0.48], [1.8, 2.0, 5.5, 2.2, '168,85,247', 0.45]],
        dung(L) {
          L.tien(0, 0, 3.2, [[2.8, 0], [2.9, 0.12], [2.6, 0.14], [0, 0.14]], '#182238', 0, { n: 36 });
          L.tien(0, 0.145, 3.2, [[2.55, 0], [2.65, 0.02], [2.45, 0.02]], '#38bdf8', 6, { n: 36 });
          for (const [x, y, z] of [[-2.6, 1.8, 6.2], [2.8, 2.2, 6.8], [-1.4, 3.0, 8.0], [1.6, 1.5, 7.5]]) {
            L.mem(x, y, z, 0.45, 0.35, 0.45, '#2b3a55', 0, 0.6);
          }
        }
      };
      NOI_.vu_tru = ['vu tru', 'vũ trụ', 'khong gian', 'không gian', 'da vu tru', 'đa vũ trụ', 'thien ha', 'thiên hà', 'hanh tinh', 'hành tinh', 'marvel', 'avengers'];

      KHO.dau_truong = {
        ten: 'Đấu trường quyết chiến', kenh: 'hanhdong', buoi: ['chieu', 'dem'], ngoaiTroi: 1,
        den: [0.5, 4.0, 1.0], sang: 2.3, troi: 1, loc: 'chieu', nui: 1,
        cam: { y: 1.40 }, hat: ['bui'],
        quang: [[0.0, 2.2, 4.8, 2.4, '245,158,11', 0.42]],
        dung(L) {
          L.tien(0, 0, 3.2, [[3.6, 0], [3.6, 0.15], [0, 0.15]], '#4a3f38', 0, { n: 40 });
          L.tien(0, 0.155, 3.2, [[3.0, 0], [3.12, 0.02], [2.9, 0.02]], '#f59e0b', 6, { n: 40 });
          for (let i = 0; i < 6; i++) {
            const a = -2.4 + i * 0.96, x = Math.sin(a) * 4.2, z = 3.2 + Math.cos(a) * 4.2;
            L.hop(x - 0.32, 0, z - 0.32, x + 0.32, 3.2, z + 0.32, '#5a4d44');
          }
        }
      };
      NOI_.dau_truong = ['dau truong', 'đấu trường', 'vo dai', 'võ đài', 'loi dai', 'lôi đài', 'quyet dau', 'quyết đấu', 'ty thi', 'tỷ thí'];

      KHO.cyberpunk = {
        ten: 'Thành phố Cyberpunk', kenh: 'hanhdong', buoi: ['dem'], ngoaiTroi: 1, toi: 1,
        den: [0.0, 3.5, 1.0], sang: 2.0, troi: 1, loc: 'dem', nui: 0,
        cam: { y: 1.38 }, hat: ['bui'],
        quang: [[-2.0, 2.2, 4.5, 1.8, '34,211,238', 0.48], [2.0, 2.2, 4.5, 1.8, '244,63,94', 0.48]],
        dung(L) {
          L.hop(-7, -0.1, -2, 7, 0, 12, '#0b1020');
          L.hop(-0.08, 0.01, 0, 0.08, 0.025, 10, '#22d3ee', 6);
          for (const x of [-2.8, 2.8]) {
            L.hop(x - 0.8, 0, 3.0, x + 0.8, 5.0, 8.5, '#121a30');
            L.hop(x - 0.82, 1.4, 3.5, x + 0.82, 1.52, 8.0, x < 0 ? '#22d3ee' : '#f43f5e', 6);
            L.hop(x - 0.82, 2.8, 3.5, x + 0.82, 2.92, 8.0, x < 0 ? '#a855f7' : '#22d3ee', 6);
          }
        }
      };
      NOI_.cyberpunk = ['cyberpunk', 'tuong lai', 'tương lai', 'can cu', 'căn cứ', 'phong thi nghiem', 'phòng thí nghiệm', 'thanh pho neon', 'cong nghe'];

      KHO.tien_canh = {
        ten: 'Đỉnh Núi Tiên Cảnh', kenh: 'hanhdong', buoi: ['chieu', 'sang'], ngoaiTroi: 1,
        den: [0.6, 4.2, 1.5], sang: 2.4, troi: 1, loc: 'chieu', nui: 1,
        cam: { y: 1.42 }, hat: ['bui'],
        quang: [[0.0, 2.8, 5.5, 2.8, '251,191,36', 0.45]],
        dung(L) {
          L.tien(0, 0, 3.2, [[3.4, 0], [3.5, 0.2], [0, 0.2]], '#cbd5e1', 0, { n: 36 });
          L.tien(0, 0.205, 3.2, [[2.4, 0], [2.5, 0.02], [2.3, 0.02]], '#fbbf24', 6, { n: 36 });
          for (const x of [-2.4, 2.4]) {
            L.hop(x - 0.22, 0.2, 5.2, x + 0.22, 3.4, 5.64, '#b91c1c');
            L.hop(x - 0.4, 3.35, 5.0, x + 0.4, 3.55, 5.8, '#fbbf24');
          }
        }
      };
      NOI_.tien_canh = ['tien canh', 'tiên cảnh', 'nui tien', 'núi tiên', 'dinh nui', 'đỉnh núi', 'tong mon', 'tông môn', 'kiem vuc', 'kiếm vực', 'may mu', 'mây mù'];

      // === +8 BỐI CẢNH / MAP 3D MỞ RỘNG (Tận Thế, Học Đường, Hẻm Tối, Sân Bóng, Huyết Ngục, Bí Cảnh, Penthouse VIP, Bệnh Viện Ma) ===
      KHO.tan_the = {
        ten: 'Thành Phố Tận Thế', kenh: 'hanhdong', buoi: ['chieu', 'dem'], ngoaiTroi: 1, toi: 1,
        den: [0.5, 3.6, 1.2], sang: 1.9, troi: 1, loc: 'chieu', nui: 1,
        cam: { y: 1.40, z: -1.1 }, hat: ['bui'],
        quang: [[0.0, 2.4, 6.2, 3.0, '234,88,12', 0.55], [-2.2, 1.4, 4.5, 1.8, '239,68,68', 0.42]],
        dung(L) {
          L.hop(-8, -0.2, -2, 8, 0, 14, '#241e1c');
          L.hop(-1.8, 0.01, -1, 1.8, 0.03, 12, '#332c29');
          // Tòa nhà sập nghiêng 2 bên đường + xe cháy bốc lửa
          for (const [x, z, h, w] of [[-3.1, 4.8, 4.6, 0.95], [3.2, 5.4, 3.9, 0.9], [-2.6, 8.2, 5.2, 1.1], [2.7, 8.8, 4.4, 1.0]]) {
            L.hop(x - w, 0, z - w, x + w, h, z + w, '#38302e');
            L.hop(x - w * 0.7, 0.8, z - w - 0.04, x + w * 0.7, h - 0.6, z - w, '#1a1514');
          }
          // Xe hỏng bốc cháy
          L.hop(-1.4, 0, 4.8, -0.2, 0.68, 6.4, '#4b3b36');
          L.hop(-1.2, 0.65, 5.0, -0.4, 0.85, 5.8, '#f97316', 6);
        }
      };
      NOI_.tan_the = ['thanh pho tan the', 'thành phố tận thế', 'tan the', 'tận thế', 'zombie', 'xac song', 'xác sống', 'pho hoang', 'phố hoang', 'do thi sup do'];

      KHO.cong_truong = {
        ten: 'Cổng Trường / Sân Trường', kenh: 'hanhdong', buoi: ['sang', 'chieu'], ngoaiTroi: 1,
        den: [0.6, 4.2, 1.4], sang: 2.35, troi: 1, loc: 'sang', nui: 0,
        cam: { y: 1.38 }, hat: [],
        quang: [[0.0, 2.8, 5.2, 2.2, '253,224,71', 0.30]],
        dung(L) {
          L.hop(-8, -0.1, -2, 8, 0, 14, '#8b929e');
          // Hai trụ cổng trường vàng + vòm cổng + dãy nhà lớp học phía sau
          for (const x of [-2.0, 2.0]) {
            L.hop(x - 0.34, 0, 4.2, x + 0.34, 2.9, 4.88, '#e8c468');
            L.hop(x - 0.42, 2.85, 4.12, x + 0.42, 3.05, 4.96, '#991b1b');
          }
          L.hop(-2.4, 2.95, 4.25, 2.4, 3.45, 4.8, '#1e3a8a');
          L.hop(-5.5, 0, 4.4, -2.3, 1.8, 4.65, '#d6b25e');
          L.hop(2.3, 0, 4.4, 5.5, 1.8, 4.65, '#d6b25e');
          L.hop(-5.0, 0, 7.8, 5.0, 4.2, 9.8, '#f1dc9e');
          L.hop(-5.2, 4.15, 7.6, 5.2, 4.6, 10.0, '#b91c1c');
        }
      };
      NOI_.cong_truong = ['cong truong', 'cổng trường', 'san truong', 'sân trường', 'truong hoc', 'trường học', 'lop hoc', 'lớp học', 'hanh lang truong'];

      KHO.hem_toi = {
        ten: 'Hẻm Sau Trường / Kho Bãi Đêm', kenh: 'hanhdong', buoi: ['dem'], ngoaiTroi: 1, toi: 1,
        den: [0.0, 3.5, 1.8], sang: 1.75, troi: 1, loc: 'dem', nui: 0,
        cam: { y: 1.36 }, hat: ['bui'],
        quang: [[-1.6, 2.4, 4.4, 1.8, '251,191,36', 0.48], [1.8, 1.8, 5.6, 1.5, '239,68,68', 0.32]],
        dung(L) {
          L.hop(-6, -0.1, -2, 6, 0, 12, '#1b1e26');
          L.hop(-3.6, 0, -1, -2.4, 4.4, 10, '#2a2e38');
          L.hop(2.4, 0, -1, 3.6, 4.4, 10, '#262a33');
          L.hop(-2.4, 0, 8.8, 2.4, 3.8, 9.4, '#1f232c');
          // Thùng container & thùng hàng kho bãi + đèn đường vàng
          L.hop(-2.3, 0, 4.8, -1.1, 1.4, 6.6, '#7f1d1d');
          L.hop(1.2, 0, 5.2, 2.3, 1.1, 6.5, '#78350f');
          L.hop(-2.35, 3.1, 4.2, -1.6, 3.22, 4.45, '#fde047', 6);
        }
      };
      NOI_.hem_toi = ['hem sau truong', 'hẻm sau trường', 'hem toi', 'hẻm tối', 'kho bai', 'kho bãi', 'nha kho', 'nhà kho', 'quan game', 'quán game', 'ngo hem'];

      KHO.san_bong = {
        ten: 'Sân Bóng Đá Đêm', kenh: 'hanhdong', buoi: ['dem', 'chieu'], ngoaiTroi: 1, toi: 1,
        den: [0.0, 4.4, 1.6], sang: 2.15, troi: 1, loc: 'dem', nui: 0,
        cam: { y: 1.42 }, hat: ['bui'],
        quang: [[-2.6, 3.6, 6.5, 2.4, '224,242,254', 0.55], [2.6, 3.6, 6.5, 2.4, '224,242,254', 0.55]],
        dung(L) {
          L.hop(-8, -0.1, -2, 8, 0, 14, '#166534');
          L.hop(-4.2, 0.01, 2.8, 4.2, 0.03, 2.94, '#f8fafc', 6);
          L.hop(-1.8, 0, 7.6, -1.68, 2.1, 7.72, '#f8fafc');
          L.hop(1.68, 0, 7.6, 1.8, 2.1, 7.72, '#f8fafc');
          L.hop(-1.8, 2.0, 7.6, 1.8, 2.14, 7.72, '#f8fafc');
          for (const x of [-3.6, 3.6]) {
            L.hop(x - 0.1, 0, 6.8, x + 0.1, 4.6, 7.0, '#475569');
            L.hop(x - 0.55, 4.3, 6.6, x + 0.55, 4.7, 7.0, '#e0f2fe', 6);
          }
        }
      };
      NOI_.san_bong = ['san bong', 'sân bóng', 'san van dong', 'sân vận động', 'khan dai', 'khán đài', 'chung ket', 'chung kết', 'ban ket'];

      KHO.huyet_nguc = {
        ten: 'Ma Giới / Huyết Ngục', kenh: 'hanhdong', buoi: ['dem'], ngoaiTroi: 1, toi: 1,
        den: [0.0, 3.4, 1.8], sang: 1.85, troi: 1, loc: 'dem', nui: 1,
        cam: { y: 1.40 }, hat: ['bui'],
        quang: [[0.0, 2.6, 6.2, 3.2, '220,38,38', 0.60], [-2.0, 1.5, 4.5, 1.8, '147,51,234', 0.40]],
        dung(L) {
          L.hop(-8, -0.2, -2, 8, 0, 14, '#14080c');
          L.hop(-0.4, 0.01, 1.2, 0.4, 0.03, 11.0, '#ef4444', 6);
          for (const [x, z, h] of [[-2.8, 4.8, 4.2], [2.9, 5.2, 3.8], [-1.9, 7.6, 5.0], [2.1, 8.0, 4.8]]) {
            L.hop(x - 0.55, 0, z - 0.55, x + 0.55, h, z + 0.55, '#2b0f17');
            L.hop(x - 0.14, 0.5, z - 0.58, x + 0.14, h - 0.4, z - 0.55, '#dc2626', 6);
          }
        }
      };
      NOI_.huyet_nguc = ['huyet nguc', 'huyết ngục', 'ma gioi', 'ma giới', 'dia nguc', 'địa ngục', 'dung nham', 'ma vuc', 'ma vực', 'huyet hai'];

      KHO.bi_canh = {
        ten: 'Bí Cảnh Cổ Mộ / Di Tích', kenh: 'hanhdong', buoi: ['dem'], ngoaiTroi: 1, toi: 1,
        den: [0.0, 3.5, 1.8], sang: 1.8, troi: 1, loc: 'dem', nui: 1,
        cam: { y: 1.38 }, hat: ['bui'],
        quang: [[0.0, 2.2, 5.2, 2.4, '45,212,191', 0.50], [-2.2, 2.0, 4.6, 1.4, '56,189,248', 0.40]],
        dung(L) {
          L.hop(-8, -0.1, -2, 8, 0, 14, '#131d21');
          for (const x of [-2.2, 2.2]) {
            L.hop(x - 0.35, 0, 4.6, x + 0.35, 3.6, 5.3, '#26383e');
            L.hop(x - 0.1, 1.6, 4.55, x + 0.1, 2.8, 4.6, '#2dd4bf', 6);
          }
          L.hop(-2.6, 3.5, 4.5, 2.6, 4.0, 5.4, '#1f2e34');
        }
      };
      NOI_.bi_canh = ['bi canh', 'bí cảnh', 'co mo', 'cổ mộ', 'di tich', 'di tích', 'den tho', 'đền thờ', 'nghia trang', 'nghĩa trang', 'rung ma'];

      KHO.phong_hop_vip = {
        ten: 'Penthouse / Phòng Chủ Tịch VIP', kenh: 'hanhdong', buoi: ['dem'], toi: 1,
        den: [0.0, 3.6, 2.0], sang: 2.1, troi: 0, loc: 'dem', nui: 0,
        cam: { y: 1.40 }, hat: [],
        quang: [[0.0, 2.8, 4.8, 2.2, '251,191,36', 0.42], [2.2, 2.0, 5.5, 1.6, '56,189,248', 0.35]],
        dung(L) {
          if (typeof phongHop === 'function') phongHop(L, { x: 3.8, z: 6.4, h: 3.8, t: '#181c26', s: '#11141c', sm: 0 });
          else L.hop(-4, -0.1, -1, 4, 0, 8, '#11141c');
          L.hop(-1.8, 0, 4.2, 1.8, 0.85, 5.1, '#1e293b');
          L.hop(-1.85, 0.83, 4.18, 1.85, 0.90, 5.12, '#eab308', 6);
          L.hop(-2.8, 0.8, 6.2, 2.8, 3.4, 6.35, '#0f172a');
          for (let i = -2; i <= 2; i++) {
            L.hop(i * 1.0 - 0.18, 1.1, 6.18, i * 1.0 + 0.18, 2.6 + (i % 2) * 0.4, 6.22, '#38bdf8', 6);
          }
        }
      };
      NOI_.phong_hop_vip = ['phong chu tich', 'phòng chủ tịch', 'penthouse', 'tap doan', 'tập đoàn', 'van phong', 'văn phòng', 'biet thu', 'biệt thự', 'le duong', 'lễ đường', 'phong hop'];

      KHO.benh_vien_ma = {
        ten: 'Hành Lang Linh Dị / Bệnh Viện Hoang', kenh: 'hanhdong', buoi: ['dem'], toi: 1,
        den: [0.0, 3.2, 2.0], sang: 1.65, troi: 0, loc: 'dem', nui: 0,
        cam: { y: 1.38 }, hat: ['bui'],
        quang: [[0.0, 2.8, 4.5, 2.0, '52,211,153', 0.45], [0.0, 2.6, 7.2, 1.8, '16,185,129', 0.35]],
        dung(L) {
          if (typeof phongHop === 'function') phongHop(L, { x: 2.4, z: 8.5, h: 3.4, t: '#16211e', s: '#0f1715', sm: 0 });
          else L.hop(-3, -0.1, -1, 3, 0, 9, '#0f1715');
          for (const z of [3.2, 5.6, 7.6]) {
            L.hop(-0.7, 3.15, z, 0.7, 3.25, z + 0.16, '#6ee7b7', 6);
          }
        }
      };
      NOI_.benh_vien_ma = ['benh vien', 'bệnh viện', 'hanh lang toi', 'hành lang tối', 'linh di', 'linh dị', 'nha hoang', 'nhà hoang', 'phong giam thi', 'phòng giám thị'];

      // === XÓA SẠCH CHỮ TRUNG ĐÀI LOAN KHỎI CÁC MAP GỐC (lop_hoc, pho_dem, ga_tau) ===
      if (KHO.lop_hoc && typeof o_ === 'function' && typeof cu === 'function') {
        KHO.lop_hoc.anh = function (g) {
          o_(g, 0, 0, 1500, 560, '#1f4d3d');
          o_(g, 24, 24, 1452, 512, '#245946');
          cu(g, 'LỚP 11A1 — ĐOÀN KẾT & BẢN LĨNH', 750, 175, 76, '#f6f3e4', 'T', 800);
          cu(g, 'Không im lặng trước cái xấu', 750, 310, 54, '#fde68a', 'T', 700);
          cu(g, 'HỌC TẬP · RÈN LUYỆN · BẢO VỆ BẠN BÈ', 750, 445, 42, '#bbf7d0', 'T', 700);
        };
      }
      if (KHO.pho_dem && typeof o_ === 'function' && typeof cu === 'function') {
        KHO.pho_dem.anh = function (g) {
          [['TRÀ CHANH', '#ff5a8a'], ['PHỞ ĐÊM', '#ffb13d'], ['CÀ PHÊ 24H', '#5ff0ff'], ['TIỆM GAME', '#7dff9a'], ['BÚN CHẢ', '#ff5a4a'], ['KARAOKE', '#c98aff'], ['NHÀ SÁCH', '#ffd35a'], ['QUÁN NƯỚC', '#5fb8ff']].forEach(([s, c], i) => {
            const x = (i % 4) * 375, y = Math.floor(i / 4) * 280;
            o_(g, x + 12, y + 12, 351, 256, '#121828');
            cu(g, s, x + 187, y + 150, 54, c, 'T', 900);
          });
        };
      }
      if (KHO.ga_tau && typeof o_ === 'function' && typeof cu === 'function') {
        KHO.ga_tau.anh = function (g) {
          o_(g, 0, 0, 1500, 300, '#1c2a48');
          o_(g, 0, 250, 1500, 50, '#d8362c');
          cu(g, 'NHÀ GA TRUNG TÂM', 750, 130, 110, '#fff', 'T', 900);
          cu(g, 'CENTRAL STATION · TUYẾN SỐ 1', 750, 215, 46, '#cfe0ff', 'T', 700);
        };
      }
    }
  } catch (e) {
    console.warn('[vsub_pro_vfx] KHO register warn:', e);
  }

  // =========================================================================
  // 4. HOOK docKB & dungKB: TỰ GẮN ĐỘNG TÁC CHIẾN ĐẤU 3D + SẠCH PHỤ ĐỀ + VFX
  // =========================================================================
  const SKILL_TO_POSE = {
    sam_set: 'tung chiêu',
    lua_rong: 'tung chiêu',
    nang_luong: 'tung chiêu',
    doi_chuong: 'tung chiêu',
    kiem_khi: 'vung kiếm',
    lien_hoan_tram: 'vung kiếm',
    hao_quang: 'tụ khí',
    bong_toi: 'bay lên',
    lanh_dia: 'triệu hồi',
    ma_phap: 'triệu hồi',
    bang_gia: 'tung chiêu',
    vu_no: 'tung chiêu',
    toc_do: 'đấm',
    khien: 'đỡ đòn',
    sao_bang: 'bay lên'
  };

  const _origDocKB = window.docKB;
  const _origDungKB = window.dungKB;
  const _origVeKB = window.veKB;
  let _VSUB_ACTIVE_VFX = [];

  function normalizeScriptForEngine(rawText) {
    return String(rawText || '').split(/\r?\n/).map(line => {
      let s = line.trim();
      // Chuẩn hóa kiểu AI hay viết sai: `CẢNH 1 - cổng trường: mô tả...` -> 2 dòng hợp lệ `CẢNH: cổng trường` + `KỂ: mô tả...`
      const mBadScene = s.match(/^CẢNH\s*\d*\s*[—–\-]\s*([^:|]+?)\s*:\s*(.+)$/i);
      if (mBadScene) {
        return 'CẢNH: ' + mBadScene[1].trim() + '\nKỂ: ' + mBadScene[2].trim();
      }
      // Gỡ dấu ngoặc kép trong tên nhân vật (`Tú "Sẹo" (giận): ...` -> `Tú Sẹo (giận): ...`)
      if (/^VAI\s*:/i.test(s)) {
        return s.replace(/["“”]/g, '');
      }
      const mSp = s.match(/^([^:()]{1,36}?)(\s*(?:\([^)]*\))?\s*:\s*)(.*)$/);
      if (mSp && /["“”]/.test(mSp[1])) {
        return mSp[1].replace(/["“”]/g, '') + mSp[2] + mSp[3];
      }
      return line;
    }).join('\n');
  }

  if (typeof _origDocKB === 'function') {
    window.docKB = function (scriptText, opts) {
      const normScript = normalizeScriptForEngine(scriptText);
      const kb = _origDocKB(normScript, opts);
      try {
        const lowAll = normScript.toLowerCase();
        // Chỉ ép cảnh sử thi cho truyện Siêu Anh Hùng / Tu Tiên / Tận Thế / Đa Vũ Trụ (KHÔNG phá cảnh Học Đường / Tổng Tài!)
        const isSchoolOrModern = /(cổng trường|sân trường|học sinh|lớp trưởng|giám thị|tổng tài|chủ tịch|quán nước|hẻm sau trường)/.test(lowAll);
        const isEpic = !isSchoolOrModern && /(avengers|doom|marvel|thần sấm|siêu anh hùng|tu tiên|kiếm sĩ|ma vương|chiến trường|đa vũ trụ|pháp sư|tận thế|zombie|cyberpunk)/.test(lowAll);
        if (isEpic && Array.isArray(kb.canh)) {
          const epicScenes = ['chien_truong', 'vu_tru', 'cung_hac_am', 'dau_truong'];
          kb.canh.forEach((c, idx) => {
            if (c && /^(pho_dem|quan_mi|phong_tro|san_nha_que)$/.test(c.id)) {
              c.id = epicScenes[idx % epicScenes.length];
              c.b = 'dem';
            }
          });
        }
      } catch (_) {}
      return kb;
    };
  }

  if (typeof _origDungKB === 'function') {
    window.dungKB = function (kb, dai) {
      const tl = _origDungKB(kb, dai) || (typeof TL_ !== 'undefined' ? TL_ : null);
      const vfxList = [];
      if (tl && Array.isArray(tl.phude)) {
        const keptPhude = [];
        for (const p of tl.phude) {
          if (!p || typeof p.s !== 'string') continue;
          // QUAN TRỌNG: PHAN() của may.js chèn '|' vào giữa `[SKILL: tốc|độ]` -> phải đổi '|' thành khoảng trắng trước khi bắt tag!
          const flat = p.s.replace(/\|/g, ' ');
          const sk = autoDetectSkillFromLine(flat);
          if (sk) {
            const ev = { t0: p.t0, t1: Math.max(p.t1, p.t0 + 2.4), key: sk.key, label: sk.label, explicit: sk.explicit };
            vfxList.push(ev);
            // Tự động gắn động tác 3D chiến đấu cho nhân vật trong cảnh tại mốc p.t0!
            try {
              const scene = (tl.canh || []).find(c => p.t0 >= c.t0 - 0.1 && p.t0 <= c.t1 + 0.1);
              if (scene && scene.P) {
                const chars = Object.values(scene.P);
                const pose = SKILL_TO_POSE[sk.key] || 'tung chiêu';
                chars.forEach((ch, ci) => {
                  if (!ch || !Array.isArray(ch.ev)) return;
                  const act = ci === 0 ? pose : (sk.key === 'doi_chuong' ? 'tung chiêu' : (ci % 2 === 1 ? 'đỡ đòn' : 'tụ khí'));
                  ch.ev.push({ t: Math.max(scene.t0, p.t0 - 0.12), cu: [act], cat: 0 });
                  ch.ev.sort((a, b) => a.t - b.t);
                });
              }
            } catch (_) {}
          }
          // Gỡ sạch thẻ kể cả khi bị PHAN() cắt dòng bằng '|' ở giữa (vd `[SKILL: tốc|độ]`)!
          const strippedWhole = p.s.replace(/\[[^\]]*\]/g, m => {
            const joined = m.replace(/\|/g, ' ');
            return TAG_CLEAN_RE.test(joined) ? (TAG_CLEAN_RE.lastIndex = 0, '') : m;
          });
          TAG_CLEAN_RE.lastIndex = 0;
          const cleaned = strippedWhole.split('|').map(cleanSubtitleText).filter(Boolean).join('|');
          if (cleaned) {
            p.s = cleaned;
            keptPhude.push(p);
          }
        }
        tl.phude = keptPhude;
      }
      if (tl && Array.isArray(tl.shots)) {
        for (const sh of tl.shots) {
          if (sh && typeof sh.chu === 'string') sh.chu = cleanSubtitleText(sh.chu.replace(/\|/g, ' '));
          if (sh && Array.isArray(sh.s)) sh.s = sh.s.map(x => cleanSubtitleText(String(x || '').replace(/\|/g, ' '))).filter(Boolean);
        }
      }
      _VSUB_ACTIVE_VFX = vfxList;
      if (tl) tl.__vsubVfx = vfxList;
      return tl;
    };
  }

  // =========================================================================
  // 5. SAKUGA VFX RENDERER V3 (16 SKILLS + IMPACT FRAMES + RGB SPLIT + CINEMA BARS)
  // =========================================================================
  function randSeed(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function drawFractalBolt(g, x1, y1, x2, y2, depth, seed, width, glowColor) {
    if (depth <= 0) {
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2);
      g.strokeStyle = glowColor; g.lineWidth = width * 2.8; g.stroke();
      g.strokeStyle = '#ffffff'; g.lineWidth = Math.max(1.5, width); g.stroke();
      return;
    }
    const mx = (x1 + x2) * 0.5 + (randSeed(seed * 17.3) - 0.5) * Math.hypot(x2 - x1, y2 - y1) * 0.34;
    const my = (y1 + y2) * 0.5 + (randSeed(seed * 31.7) - 0.5) * Math.hypot(x2 - x1, y2 - y1) * 0.22;
    drawFractalBolt(g, x1, y1, mx, my, depth - 1, seed * 2 + 1, width, glowColor);
    drawFractalBolt(g, mx, my, x2, y2, depth - 1, seed * 2 + 2, width, glowColor);
    // Nhánh sét phụ
    if (depth >= 2 && randSeed(seed * 43.1) > 0.42) {
      const bx = mx + (randSeed(seed * 59.3) - 0.5) * 320;
      const by = my + 120 + randSeed(seed * 71.1) * 240;
      drawFractalBolt(g, mx, my, bx, by, depth - 2, seed * 3 + 7, width * 0.52, glowColor);
    }
  }

  function drawImpactFrame(g, W, H, t, intensity) {
    // Anime Sakuga Impact Frame (Chớp đen-trắng tương phản cực mạnh trong 0.09s đầu đòn chí mạng!)
    g.save();
    g.fillStyle = intensity > 0.5 ? '#05050a' : '#f8fafc';
    g.globalAlpha = 0.78;
    g.fillRect(0, 0, W, H);
    const cx = W * 0.5, cy = H * 0.48;
    const strokeCol = intensity > 0.5 ? '#ffffff' : '#05050a';
    g.strokeStyle = strokeCol;
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2 + randSeed(i * 11) * 0.06;
      const r0 = 80 + randSeed(i * 19) * 180;
      g.lineWidth = 4 + randSeed(i * 23) * 14;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      g.lineTo(cx + Math.cos(a) * 1300, cy + Math.sin(a) * 1300);
      g.stroke();
    }
    g.restore();
  }

  function drawVfxLayer(g, W, H, t, ev) {
    const dur = Math.max(0.5, ev.t1 - ev.t0);
    const p = Math.max(0, Math.min(1, (t - ev.t0) / dur));
    const env = Math.sin(Math.min(1, p * 4.5) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - p) * 3.5) * Math.PI * 0.5);
    if (env <= 0.01) return;

    const cx = W * 0.5, cy = H * 0.48;
    const key = ev.key;

    // Impact Frame 2 khung hình cho các chiêu chí mạng!
    if (/^(vu_no|lien_hoan_tram|doi_chuong|sam_set|kiem_khi)$/.test(key) && p >= 0.06 && p <= 0.12) {
      drawImpactFrame(g, W, H, t, (p - 0.06) / 0.06);
    }

    g.save();
    g.globalCompositeOperation = 'lighter';
    g.globalAlpha = Math.min(1, env * 0.96);

    if (key === 'doi_chuong') {
      // ĐỐI CHƯỞNG (Beam Clash): Luồng xanh ngọc Doom (trái) đụng độ luồng xanh dương/vàng Siêu anh hùng (phải)!
      const midX = cx + Math.sin(t * 7) * 95;
      const bw = 95 + Math.sin(t * 36) * 24;
      // Luồng trái (Emerald Doom)
      const gL = g.createLinearGradient(0, cy - bw * 1.9, 0, cy + bw * 1.9);
      gL.addColorStop(0, 'rgba(16,185,129,0)'); gL.addColorStop(0.35, 'rgba(16,185,129,0.85)');
      gL.addColorStop(0.5, '#ecfdf5'); gL.addColorStop(0.65, 'rgba(16,185,129,0.85)'); gL.addColorStop(1, 'rgba(16,185,129,0)');
      g.fillStyle = gL; g.fillRect(0, cy - bw * 1.9, midX, bw * 3.8);
      // Luồng phải (Cyan/Gold Hero)
      const gR = g.createLinearGradient(0, cy - bw * 1.9, 0, cy + bw * 1.9);
      gR.addColorStop(0, 'rgba(56,189,248,0)'); gR.addColorStop(0.35, 'rgba(56,189,248,0.85)');
      gR.addColorStop(0.5, '#fef9c3'); gR.addColorStop(0.65, 'rgba(245,158,11,0.85)'); gR.addColorStop(1, 'rgba(56,189,248,0)');
      g.fillStyle = gR; g.fillRect(midX, cy - bw * 1.9, W - midX, bw * 3.8);
      // Lõi va chạm plasma bùng nổ ở giữa
      const coreR = 220 + Math.sin(t * 44) * 45;
      const cg = g.createRadialGradient(midX, cy, 12, midX, cy, coreR);
      cg.addColorStop(0, '#ffffff'); cg.addColorStop(0.35, '#a7f3d0'); cg.addColorStop(0.7, 'rgba(56,189,248,0.45)'); cg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = cg; g.fillRect(midX - coreR, cy - coreR, coreR * 2, coreR * 2);
      // Tia sét văng ra từ điểm đối chưởng
      const tick = Math.floor(t * 18);
      for (let i = 0; i < 6; i++) {
        const a = randSeed(tick * 13 + i * 7) * Math.PI * 2;
        drawFractalBolt(g, midX, cy, midX + Math.cos(a) * 340, cy + Math.sin(a) * 340, 2, tick + i * 19, 4, 'rgba(110,255,210,0.75)');
      }
    } else if (key === 'lien_hoan_tram') {
      // LIÊN HOÀN TRẢM (Judgement Cut): 14 đường kiếm rạch không gian phát sáng liên tiếp rồi vỡ màn hình!
      const nSlash = Math.min(14, Math.floor(p * 22) + 2);
      for (let i = 0; i < nSlash; i++) {
        const a = randSeed(i * 29 + 3) * Math.PI;
        const ox = cx + (randSeed(i * 17) - 0.5) * 620;
        const oy = cy + (randSeed(i * 41) - 0.5) * 860;
        const len = 520 + randSeed(i * 13) * 420;
        const dx = Math.cos(a) * len, dy = Math.sin(a) * len;
        g.beginPath(); g.moveTo(ox - dx, oy - dy); g.lineTo(ox + dx, oy + dy);
        g.lineCap = 'round';
        g.strokeStyle = i % 2 ? 'rgba(56, 189, 248, 0.72)' : 'rgba(192, 132, 252, 0.72)';
        g.lineWidth = 22; g.stroke();
        g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.stroke();
      }
      if (p > 0.72) {
        const sh = (p - 0.72) / 0.28;
        g.fillStyle = `rgba(224, 242, 254, ${(1 - sh) * 0.65})`;
        g.fillRect(0, 0, W, H);
      }
    } else if (key === 'lanh_dia') {
      // LÃNH ĐỊA TRIỂN KHAI (Domain Expansion): Vòm tối mở rộng + hoa văn ma trận + ánh sáng đỏ-tím/xanh ngọc
      g.globalCompositeOperation = 'source-over';
      const rDome = Math.min(1.0, p * 2.2) * 1250;
      const dg = g.createRadialGradient(cx, cy, rDome * 0.25, cx, cy, Math.max(40, rDome));
      dg.addColorStop(0, 'rgba(8, 6, 20, 0.15)');
      dg.addColorStop(0.7, `rgba(28, 8, 42, ${0.58 * env})`);
      dg.addColorStop(1, `rgba(4, 3, 12, ${0.86 * env})`);
      g.fillStyle = dg; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'lighter';
      // 2 vòng ma trận xoay ngược chiều
      for (const [rad, dir, col] of [[420, 1, '#f43f5e'], [310, -1.6, '#a855f7'], [540, 0.6, '#38bdf8']]) {
        g.save(); g.translate(cx, cy); g.rotate(t * dir);
        g.strokeStyle = col; g.lineWidth = 8;
        g.beginPath(); g.arc(0, 0, rad, 0, 7); g.stroke();
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          g.beginPath(); g.moveTo(Math.cos(a) * (rad - 24), Math.sin(a) * (rad - 24));
          g.lineTo(Math.cos(a) * (rad + 24), Math.sin(a) * (rad + 24)); g.stroke();
        }
        g.restore();
      }
      // Mảnh không gian vỡ bay lơ lửng
      for (let i = 0; i < 28; i++) {
        const w = (t * 0.5 + randSeed(i * 19)) % 1;
        const a = randSeed(i * 31) * Math.PI * 2;
        const r = 180 + w * 460;
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 1.2;
        g.fillStyle = i % 2 ? 'rgba(244,63,94,0.75)' : 'rgba(168,85,247,0.75)';
        g.beginPath(); g.moveTo(x, y - 22); g.lineTo(x + 14, y + 6); g.lineTo(x - 16, y + 14); g.closePath(); g.fill();
      }
    } else if (key === 'sam_set') {
      // Sấm sét phân nhánh đệ quy thật + sóng điện từ mặt đất
      const flash = Math.exp(-((p * 5) % 1) * 5) * 0.38;
      g.fillStyle = `rgba(125, 225, 255, ${flash})`; g.fillRect(0, 0, W, H);
      const tick = Math.floor(t * 16);
      g.lineCap = 'round'; g.lineJoin = 'round';
      for (let b = 0; b < 3; b++) {
        const sx = W * (0.22 + b * 0.28) + (randSeed(tick + b * 17) - 0.5) * 200;
        const ex = cx + (randSeed(tick * 5 + b * 31) - 0.5) * 320;
        drawFractalBolt(g, sx, 0, ex, H * 0.78, 3, tick * 13 + b * 41, 6, 'rgba(56,189,248,0.80)');
      }
      // Vòng điện giật dưới chân
      for (let r = 0; r < 3; r++) {
        const rw = (t * 2.2 + r * 0.33) % 1;
        g.strokeStyle = `rgba(125, 211, 252, ${(1 - rw) * 0.85})`;
        g.lineWidth = 8 * (1 - rw) + 2;
        g.beginPath(); g.ellipse(cx, H * 0.76, 80 + rw * 440, 26 + rw * 110, 0, 0, 7); g.stroke();
      }
    } else if (key === 'lua_rong') {
      // Hỏa Long Cuồng Nộ: luồng lửa uốn lượn + 60 tàn lửa rực
      const bg = g.createRadialGradient(cx, H * 0.78, 40, cx, H * 0.72, W * 0.9);
      bg.addColorStop(0, 'rgba(255, 200, 70, 0.62)'); bg.addColorStop(0.5, 'rgba(240, 65, 20, 0.35)'); bg.addColorStop(1, 'rgba(200, 20, 10, 0)');
      g.fillStyle = bg; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 64; i++) {
        const w = (t * 1.05 + randSeed(i * 7)) % 1;
        const swirl = Math.sin(w * 9 + t * 5 + (i % 3) * 2.1) * (120 + w * 240);
        const x = cx + swirl + (randSeed(i * 19) - 0.5) * 240;
        const y = H * (0.94 - w * 0.88);
        const r = (1 - w) * 44 + 8;
        const fg = g.createRadialGradient(x, y, 0, x, y, r * 2.2);
        fg.addColorStop(0, 'rgba(255, 252, 220, 0.96)');
        fg.addColorStop(0.38, 'rgba(255, 115, 18, 0.72)');
        fg.addColorStop(1, 'rgba(220, 25, 10, 0)');
        g.fillStyle = fg; g.fillRect(x - r * 2.2, y - r * 2.2, r * 4.4, r * 4.4);
      }
    } else if (key === 'kiem_khi') {
      // Kiếm Khí Trảm Thiên: 2 lớp bán nguyệt sắc lẹm + vệt dư ảnh
      const sp = (p * 2.2) % 1;
      for (const [lag, col, lw] of [[0.06, 'rgba(56,189,248,0.45)', 56], [0, 'rgba(110,231,183,0.75)', 36], [0, '#ffffff', 12]]) {
        const s2 = Math.max(0, sp - lag);
        g.save(); g.translate(cx, cy); g.rotate(-0.55 + s2 * 1.15);
        g.beginPath(); g.arc(0, 0, 400 + s2 * 300, -0.95, 0.95);
        g.strokeStyle = col; g.lineWidth = lw * (1 - s2 * 0.4); g.lineCap = 'round'; g.stroke();
        g.restore();
      }
      for (let i = 0; i < 28; i++) {
        const a = randSeed(i * 13) * Math.PI * 2;
        const d = sp * (180 + randSeed(i * 29) * 440);
        g.fillStyle = i % 2 ? '#e0f7ff' : '#a7f3d0';
        g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, (1 - sp) * 14 + 2, 0, 7); g.fill();
      }
    } else if (key === 'nang_luong') {
      // Plasma Hủy Diệt (Doctor Doom Emerald Beam)
      const beamW = 105 + Math.sin(t * 32) * 28;
      const bg = g.createLinearGradient(0, cy - beamW * 2, 0, cy + beamW * 2);
      bg.addColorStop(0, 'rgba(16,185,129,0)'); bg.addColorStop(0.32, 'rgba(16,185,129,0.82)');
      bg.addColorStop(0.5, '#ffffff'); bg.addColorStop(0.68, 'rgba(16,185,129,0.82)'); bg.addColorStop(1, 'rgba(16,185,129,0)');
      g.fillStyle = bg; g.fillRect(0, cy - beamW * 2, W, beamW * 4);
      for (let i = 0; i < 5; i++) {
        const rw = (t * 2.0 + i * 0.2) % 1;
        g.strokeStyle = `rgba(110, 255, 200, ${(1 - rw) * 0.9})`;
        g.lineWidth = 12 * (1 - rw) + 2;
        g.beginPath(); g.ellipse(cx, cy, 90 + rw * 520, 150 + rw * 580, 0, 0, 7); g.stroke();
      }
    } else if (key === 'ma_phap') {
      g.save(); g.translate(cx, cy); g.scale(1, 0.58); g.rotate(t * 1.6);
      const R = 390;
      g.strokeStyle = '#fbbf24'; g.lineWidth = 14; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke();
      g.strokeStyle = '#34d399'; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, R * 0.80, 0, 7); g.stroke();
      for (let rot = 0; rot < 2; rot++) {
        g.beginPath();
        for (let i = 0; i <= 3; i++) {
          const a = rot * Math.PI / 3 + i * (Math.PI * 2 / 3);
          if (i === 0) g.moveTo(Math.cos(a) * R * 0.80, Math.sin(a) * R * 0.80);
          else g.lineTo(Math.cos(a) * R * 0.80, Math.sin(a) * R * 0.80);
        }
        g.strokeStyle = rot === 0 ? '#fde047' : '#6ee7b7'; g.lineWidth = 9; g.stroke();
      }
      g.restore();
    } else if (key === 'bang_gia') {
      const fg = g.createRadialGradient(cx, cy, 50, cx, cy, W * 0.85);
      fg.addColorStop(0, 'rgba(186,230,253,0.42)'); fg.addColorStop(1, 'rgba(14,165,233,0)');
      g.fillStyle = fg; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 42; i++) {
        const w = (t * 0.8 + randSeed(i * 11)) % 1;
        g.save(); g.translate(randSeed(i * 23) * W, w * H); g.rotate(t * 2.4 + i);
        g.fillStyle = 'rgba(224, 242, 254, 0.88)';
        g.beginPath(); g.moveTo(0, -28); g.lineTo(14, 0); g.lineTo(0, 28); g.lineTo(-14, 0); g.closePath(); g.fill();
        g.restore();
      }
    } else if (key === 'bong_toi') {
      g.globalCompositeOperation = 'source-over';
      const vg = g.createRadialGradient(cx, cy, W * 0.18, cx, cy, W * 0.85);
      vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(0.7, `rgba(6,28,20,${0.55 * env})`); vg.addColorStop(1, `rgba(2,8,10,${0.84 * env})`);
      g.fillStyle = vg; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 32; i++) {
        const w = (t * 0.95 + randSeed(i * 9)) % 1;
        const a = randSeed(i * 17) * Math.PI * 2 + t * 0.8;
        const r = 160 + w * 420;
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 1.25;
        const sg = g.createRadialGradient(x, y, 0, x, y, 85 * (1 - w) + 20);
        sg.addColorStop(0, 'rgba(52, 211, 153, 0.65)'); sg.addColorStop(0.5, 'rgba(139, 92, 246, 0.35)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = sg; g.fillRect(x - 105, y - 105, 210, 210);
      }
    } else if (key === 'vu_no') {
      const ep = (p * 1.8) % 1;
      const blastR = 80 + ep * 820;
      const eg = g.createRadialGradient(cx, cy, 0, cx, cy, blastR);
      eg.addColorStop(0, `rgba(255,255,245,${(1 - ep) * 0.95})`);
      eg.addColorStop(0.42, `rgba(255,140,25,${(1 - ep) * 0.72})`);
      eg.addColorStop(1, 'rgba(220,20,10,0)');
      g.fillStyle = eg; g.fillRect(0, 0, W, H);
      for (const mult of [0.85, 1.08]) {
        g.strokeStyle = `rgba(255, 235, 160, ${(1 - ep) * 0.9})`;
        g.lineWidth = 26 * (1 - ep) + 3;
        g.beginPath(); g.arc(cx, cy, blastR * mult, 0, 7); g.stroke();
      }
    } else if (key === 'toc_do') {
      const tick = Math.floor(t * 20);
      for (let i = 0; i < 64; i++) {
        const a = (i / 64) * Math.PI * 2 + randSeed(tick + i) * 0.08;
        const r0 = 220 + randSeed(tick * 7 + i * 3) * 200;
        g.strokeStyle = i % 3 ? 'rgba(255,255,255,0.62)' : 'rgba(56,189,248,0.65)';
        g.lineWidth = 3 + randSeed(i * 5) * 7;
        g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * 1250, cy + Math.sin(a) * 1250); g.stroke();
      }
    } else if (key === 'khien') {
      g.save(); g.translate(cx, cy);
      const sr = 380 + Math.sin(t * 10) * 16;
      for (const sc of [1.0, 0.72]) {
        g.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3 + Math.PI / 6;
          if (i === 0) g.moveTo(Math.cos(a) * sr * sc, Math.sin(a) * sr * sc);
          else g.lineTo(Math.cos(a) * sr * sc, Math.sin(a) * sr * sc);
        }
        g.closePath();
        g.fillStyle = 'rgba(56, 189, 248, 0.16)'; g.fill();
        g.strokeStyle = '#38bdf8'; g.lineWidth = sc === 1 ? 14 : 6; g.stroke();
      }
      g.restore();
    } else if (key === 'sao_bang') {
      // Vết nứt đa vũ trụ + mưa sao băng rực cháy
      const tick = Math.floor(t * 6);
      drawFractalBolt(g, W * 0.12, H * 0.08, W * 0.88, H * 0.42, 3, tick + 9, 5, 'rgba(192,132,252,0.85)');
      for (let i = 0; i < 24; i++) {
        const w = (t * 1.2 + randSeed(i * 11)) % 1;
        const sx = randSeed(i * 37) * W * 1.25;
        const sy = -100 + w * (H + 220);
        const ex = sx - w * 560;
        const mg = g.createLinearGradient(ex, sy, ex + 160, sy - 200);
        mg.addColorStop(0, '#ffffff'); mg.addColorStop(0.35, i % 2 ? '#38bdf8' : '#c084fc'); mg.addColorStop(1, 'rgba(56,189,248,0)');
        g.strokeStyle = mg; g.lineWidth = 9; g.lineCap = 'round';
        g.beginPath(); g.moveTo(ex, sy); g.lineTo(ex + 160, sy - 200); g.stroke();
      }
    } else {
      // Hào quang bộc phát + tia sét xung quanh
      const ag = g.createRadialGradient(cx, cy + 120, 40, cx, cy + 60, 620);
      ag.addColorStop(0, 'rgba(255,248,190,0.48)'); ag.addColorStop(0.45, 'rgba(52,211,153,0.30)'); ag.addColorStop(1, 'rgba(16,185,129,0)');
      g.fillStyle = ag; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 48; i++) {
        const w = (t * 1.25 + randSeed(i * 13)) % 1;
        const x = cx + (randSeed(i * 29) - 0.5) * 720;
        const y = H * 0.90 - w * H * 0.78;
        g.strokeStyle = i % 2 ? 'rgba(253,224,71,0.80)' : 'rgba(52,211,153,0.80)';
        g.lineWidth = 7 * (1 - w) + 2; g.lineCap = 'round';
        g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 42 + randSeed(i * 7) * 70); g.stroke();
      }
    }
    g.restore();

    // Thanh điện ảnh (Cinema Letterbox Bars) mượt khi tung tuyệt kỹ explicit!
    if (ev.explicit) {
      const barH = Math.round(68 * env);
      g.save();
      g.fillStyle = 'rgba(4, 6, 14, 0.88)';
      g.fillRect(0, 0, W, barH);
      g.fillRect(0, H - barH, W, barH);
      g.restore();
    }
    // Tên tuyệt kỹ phong cách anime góc trên
    if (ev.label && p < 0.78 && typeof chuVien === 'function') {
      g.save();
      g.globalAlpha = Math.min(1, env);
      chuVien(g, '⚡ ' + ev.label.toUpperCase(), W / 2, 275, 50, '#6ee7b7', 900);
      g.restore();
    }
  }

  // =========================================================================
  // 6. PRO V6 CINEMA POST-PROCESSING (UFOTABLE BLOOM + GOD RAYS + LUT + VIGNETTE + EMBERS)
  // =========================================================================
  let _BLOOM_CVS = null;
  let _BLOOM_CTX = null;
  function getBloomBuffer(w, h) {
    const bw = Math.max(2, Math.floor(w / 2)), bh = Math.max(2, Math.floor(h / 2));
    if (!_BLOOM_CVS || _BLOOM_CVS.width !== bw || _BLOOM_CVS.height !== bh) {
      if (typeof document !== 'undefined' && document.createElement) {
        _BLOOM_CVS = document.createElement('canvas');
        _BLOOM_CVS.width = bw; _BLOOM_CVS.height = bh;
        _BLOOM_CTX = _BLOOM_CVS.getContext('2d');
      } else if (typeof cvs === 'function') {
        _BLOOM_CVS = cvs(bw, bh);
        _BLOOM_CTX = _BLOOM_CVS.getContext('2d');
      }
    }
    return _BLOOM_CVS ? { c: _BLOOM_CVS, g: _BLOOM_CTX, w: bw, h: bh } : null;
  }

  function drawCinemaPostPass(g, canvas, W, H, t, sceneId, hasActiveVfx, hasHeavyVfx) {
    const sid = String(sceneId || '');
    const isDarkCombat = /^(chien_truong|cung_hac_am|vu_tru|cyberpunk|tan_the|huyet_nguc|bi_canh|hem_toi|benh_vien_ma)$/.test(sid);
    const isWarmEpic = /^(cong_truong|tien_canh|dau_truong|san_bong|phong_hop_vip)$/.test(sid);

    // 1. Tia sáng xuyên mây (God Rays) & Hạt bụi năng lượng / Tàn lửa lơ lửng theo map
    g.save();
    g.globalCompositeOperation = 'screen';
    if (isWarmEpic) {
      const rayG = g.createLinearGradient(W * 0.15, 0, W * 0.85, H * 0.65);
      rayG.addColorStop(0, 'rgba(255, 232, 165, 0.16)');
      rayG.addColorStop(0.5, 'rgba(255, 210, 120, 0.06)');
      rayG.addColorStop(1, 'rgba(255, 210, 120, 0)');
      g.fillStyle = rayG;
      g.beginPath();
      g.moveTo(W * 0.05, 0); g.lineTo(W * 0.55, 0);
      g.lineTo(W * 0.95, H * 0.62); g.lineTo(W * 0.35, H * 0.62);
      g.closePath(); g.fill();
    }
    // Hạt tàn lửa / linh khí bay nổi tạo chiều sâu 3D điện ảnh
    const pCount = hasActiveVfx ? 28 : 14;
    for (let i = 0; i < pCount; i++) {
      const spd = 0.08 + randSeed(i * 19) * 0.14;
      const prog = (t * spd + randSeed(i * 41)) % 1;
      const px = (randSeed(i * 13) * W + Math.sin(t * 1.6 + i) * 38 + W) % W;
      const py = H * (1.02 - prog * 1.04);
      const rad = 2.2 + randSeed(i * 7) * (hasActiveVfx ? 4.8 : 2.8);
      g.fillStyle = sid === 'huyet_nguc' || sid === 'tan_the' || sid === 'chien_truong'
        ? (i % 2 ? 'rgba(251,146,60,0.65)' : 'rgba(248,113,113,0.55)')
        : sid === 'cyberpunk' || sid === 'vu_tru'
          ? (i % 2 ? 'rgba(56,189,248,0.60)' : 'rgba(192,132,252,0.55)')
          : 'rgba(254,240,138,0.45)';
      g.beginPath(); g.arc(px, py, rad, 0, Math.PI * 2); g.fill();
    }
    g.restore();

    // 2. Ufotable Offscreen Bloom Pass (tạo quầng phát sáng thật cho mọi Skill VFX và vùng sáng!)
    if (hasActiveVfx) {
      const buf = getBloomBuffer(W, H);
      if (buf && buf.g) {
        try {
          buf.g.clearRect(0, 0, buf.w, buf.h);
          buf.g.drawImage(canvas, 0, 0, buf.w, buf.h);
          g.save();
          g.globalCompositeOperation = 'screen';
          g.globalAlpha = hasHeavyVfx ? 0.36 : 0.24;
          if ('filter' in g) g.filter = hasHeavyVfx ? 'blur(12px) brightness(145%)' : 'blur(8px) brightness(125%)';
          g.drawImage(buf.c, 0, 0, W, H);
          g.restore();
        } catch (_) {}
      }
      // Radial Manga Speedlines cực gọn dọc rìa khung hình khi tung chiêu nặng
      if (hasHeavyVfx) {
        g.save();
        g.globalCompositeOperation = 'screen';
        const tick = Math.floor(t * 16);
        for (let i = 0; i < 36; i++) {
          const a = (i / 36) * Math.PI * 2 + randSeed(tick + i) * 0.12;
          const r0 = 360 + randSeed(tick * 5 + i) * 180;
          g.strokeStyle = 'rgba(255,255,255,0.28)';
          g.lineWidth = 2 + randSeed(i * 11) * 4;
          g.beginPath();
          g.moveTo(W * 0.5 + Math.cos(a) * r0, H * 0.45 + Math.sin(a) * r0);
          g.lineTo(W * 0.5 + Math.cos(a) * 1300, H * 0.45 + Math.sin(a) * 1300);
          g.stroke();
        }
        g.restore();
      }
    }

    // 3. Cinema Color Grading (Teal Shadows + Warm Highlights) & Lens Vignette
    g.save();
    g.globalCompositeOperation = 'multiply';
    g.fillStyle = isDarkCombat ? 'rgba(18, 36, 58, 0.14)' : 'rgba(25, 35, 55, 0.06)';
    g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'screen';
    g.fillStyle = isDarkCombat ? 'rgba(245, 130, 75, 0.045)' : 'rgba(255, 220, 150, 0.04)';
    g.fillRect(0, 0, W, H);
    g.restore();

    g.save();
    const vg = g.createRadialGradient(W * 0.5, H * 0.46, W * 0.34, W * 0.5, H * 0.48, Math.max(W, H) * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, isDarkCombat ? 'rgba(4,6,14,0.52)' : 'rgba(8,10,18,0.26)');
    g.fillStyle = vg;
    g.fillRect(0, 0, W, H);
    g.restore();
  }

  if (typeof _origVeKB === 'function') {
    window.veKB = function (t) {
      const canvas = _origVeKB(t);
      try {
        if (!canvas) return canvas;
        const g = canvas.getContext('2d');
        const W = canvas.width, H = canvas.height;
        // Xác định map hiện tại để chỉnh màu điện ảnh khớp bối cảnh
        let sceneId = '';
        try {
          if (typeof TL_ !== 'undefined' && TL_ && Array.isArray(TL_.canh)) {
            const curC = TL_.canh.find(c => t >= c.t0 - 0.05 && t <= c.t1 + 0.05);
            if (curC) sceneId = curC.id || '';
          }
        } catch (_) {}

        // Đọc trực tiếp _VSUB_ACTIVE_VFX (không phụ thuộc window.TL_!)
        const list = _VSUB_ACTIVE_VFX || [];
        const active = list.filter(e => t >= e.t0 && t <= e.t1);
        const heavy = active.some(e => /^(sam_set|vu_no|kiem_khi|nang_luong|doi_chuong|lien_hoan_tram|lanh_dia|lua_rong)$/.test(e.key));

        if (active.length) {
          // Dynamic Cinema Camera: Dutch Angle nghiêng điện ảnh + Zoom-Punch + Spring Shake!
          const tilt = heavy ? Math.sin(t * 7.5) * 0.032 : Math.sin(t * 3.2) * 0.014;
          const zoom = heavy ? 1.045 : 1.02;
          const dx = heavy ? Math.sin(t * 72) * 10 : Math.sin(t * 28) * 3;
          const dy = heavy ? Math.cos(t * 63) * 9 : Math.cos(t * 24) * 2;
          g.save();
          g.translate(W * 0.5 + dx, H * 0.5 + dy);
          g.rotate(tilt);
          g.scale(zoom, zoom);
          g.drawImage(canvas, -W * 0.5, -H * 0.5);
          g.restore();

          for (const ev of active) drawVfxLayer(g, W, H, t, ev);
        }

        // Hậu kỳ điện ảnh Pro V6 (Bloom + God Rays + Embers + Color Grading + Vignette)
        drawCinemaPostPass(g, canvas, W, H, t, sceneId, active.length > 0, heavy);
      } catch (_) {}
      return canvas;
    };
  }
})();

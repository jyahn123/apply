// ===== 앱 초기화 =====
document.addEventListener('DOMContentLoaded', () => {
    initLockScreen();
});

// ===== 비밀번호 잠금 =====
function initLockScreen() {
    const lockOverlay = document.getElementById('lock-overlay');
    const mainApp = document.getElementById('main-app');
    const pwInput = document.getElementById('password-input');
    const pwSubmit = document.getElementById('password-submit');
    const lockError = document.getElementById('lock-error');

    // 이미 인증된 경우
    if (sessionStorage.getItem('authenticated') === 'true') {
        initApp();
        return;
    }

    // 앱 초기화 (탭 이동은 가능하게)
    initApp();

    // 인증 안 된 경우 상단 배너 표시
    if (sessionStorage.getItem('authenticated') !== 'true') {
        const banner = document.createElement('div');
        banner.id = 'auth-banner';
        banner.className = 'auth-banner';
        banner.innerHTML = `<i class="fas fa-lock"></i> 둘러보기 모드입니다. 기능을 사용하려면 <button id="banner-login-btn" class="banner-login-btn">비밀번호 입력</button>이 필요합니다.`;
        document.querySelector('.tab-content').prepend(banner);

        document.getElementById('banner-login-btn').addEventListener('click', () => {
            mainApp.classList.add('blurred');
            lockOverlay.classList.remove('hidden');
            pwInput.focus();
        });
    }

    // 기능 버튼 클릭 시에만 잠금 (구경은 자유)
    const protectedSelectors = '#generate-topics, #generate-cl, #save-spec, #copy-draft, #regenerate-all, #submit-access-request';
    document.addEventListener('click', function(e) {
        if (sessionStorage.getItem('authenticated') === 'true') return;
        
        // 기능 버튼
        const protectedBtn = e.target.closest(protectedSelectors);
        if (protectedBtn) {
            e.preventDefault();
            e.stopPropagation();
            mainApp.classList.add('blurred');
            lockOverlay.classList.remove('hidden');
            pwInput.focus();
            return;
        }

        // 채용 링크 클릭
        const recruitLink = e.target.closest('.recruit-link-item, .portal-card');
        if (recruitLink) {
            e.preventDefault();
            e.stopPropagation();
            mainApp.classList.add('blurred');
            lockOverlay.classList.remove('hidden');
            pwInput.focus();
            return;
        }

        // 면접 병원 선택
        const interviewSelect = e.target.closest('#interview-hospital');
        if (interviewSelect) {
            e.preventDefault();
            e.stopPropagation();
            mainApp.classList.add('blurred');
            lockOverlay.classList.remove('hidden');
            pwInput.focus();
            return;
        }
    }, true);

    // 비밀번호 시도 횟수 체크
    const MAX_ATTEMPTS = 10;
    let attempts = parseInt(localStorage.getItem('loginAttempts') || '0');

    if (attempts >= MAX_ATTEMPTS) {
        pwInput.disabled = true;
        pwSubmit.disabled = true;
        lockError.textContent = '비밀번호 입력 횟수(10회)를 초과했습니다. 둘러보기만 가능합니다.';
        lockError.classList.remove('hidden');
    }

    // 비밀번호 제출
    pwSubmit.addEventListener('click', attemptLogin);
    pwInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') attemptLogin();
    });

    // 오버레이 바깥 클릭 시 닫기 (블러 해제, 다시 구경 가능)
    lockOverlay.addEventListener('click', function(e) {
        if (e.target === lockOverlay) {
            lockOverlay.classList.add('hidden');
            mainApp.classList.remove('blurred');
        }
    });

    function attemptLogin() {
        if (attempts >= MAX_ATTEMPTS) return;
        const password = pwInput.value.trim();
        
        hashPassword(password).then(hashedPw => {
            const ADMIN_HASH = '4b2085feaea6abbbda0b9f2b5c95cc8862dcb55e09be862511cbb7c46564f957';
            
            if (hashedPw === ADMIN_HASH) {
                localStorage.setItem('loginAttempts', '0');
                sessionStorage.setItem('authenticated', 'true');
                sessionStorage.setItem('isAdmin', 'true');
                lockOverlay.classList.add('hidden');
                mainApp.classList.remove('blurred');
                document.getElementById('admin-btn').classList.remove('hidden');
                const banner = document.getElementById('auth-banner');
                if (banner) banner.remove();
            } else if (checkUserPassword(password)) {
                localStorage.setItem('loginAttempts', '0');
                sessionStorage.setItem('authenticated', 'true');
                lockOverlay.classList.add('hidden');
                mainApp.classList.remove('blurred');
                const banner = document.getElementById('auth-banner');
                if (banner) banner.remove();
            } else {
                attempts++;
                localStorage.setItem('loginAttempts', String(attempts));
                if (attempts >= MAX_ATTEMPTS) {
                    pwInput.disabled = true;
                    pwSubmit.disabled = true;
                    lockError.textContent = '비밀번호 입력 횟수(10회)를 초과했습니다. 둘러보기만 가능합니다.';
                    lockError.classList.remove('hidden');
                } else {
                    lockError.textContent = `비밀번호가 올바르지 않습니다. (${attempts}/${MAX_ATTEMPTS})`;
                    lockError.classList.remove('hidden');
                    pwInput.value = '';
                    pwInput.focus();
                    setTimeout(() => lockError.classList.add('hidden'), 4000);
                }
            }
        });
    }

    // 접근권한 요청 버튼
    document.getElementById('request-access-btn').addEventListener('click', () => {
        lockOverlay.classList.add('hidden');
        mainApp.classList.remove('blurred');
        document.getElementById('access-request-modal').classList.remove('hidden');
    });

    // 접근권한 요청 모달 닫기
    document.getElementById('close-access-modal').addEventListener('click', () => {
        document.getElementById('access-request-modal').classList.add('hidden');
    });
    document.getElementById('access-request-modal').querySelector('.modal-overlay').addEventListener('click', () => {
        document.getElementById('access-request-modal').classList.add('hidden');
    });

    // 접근권한 요청 제출
    document.getElementById('submit-access-request').addEventListener('click', submitAccessRequest);

    // 관리자 버튼
    document.getElementById('admin-btn').addEventListener('click', () => {
        renderAdminPanel();
        document.getElementById('admin-panel-modal').classList.remove('hidden');
    });
    document.getElementById('close-admin-modal').addEventListener('click', () => {
        document.getElementById('admin-panel-modal').classList.add('hidden');
    });
    document.getElementById('admin-panel-modal').querySelector('.modal-overlay').addEventListener('click', () => {
        document.getElementById('admin-panel-modal').classList.add('hidden');
    });

    // 이미 관리자로 인증된 경우 버튼 표시
    if (sessionStorage.getItem('isAdmin') === 'true') {
        document.getElementById('admin-btn').classList.remove('hidden');
    }
}

function initApp() {
    initTabs();
    initCalendar();
    initHospitalList();
    initCoverLetter();
    initInterview();
    loadSavedSpecs();
}

// ===== 탭 관리 =====
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.add('hidden'));
            
            btn.classList.add('active');
            const targetPanel = document.getElementById(btn.dataset.tab);
            targetPanel.classList.remove('hidden');
        });
    });
}

// ===== 채용공고 링크 초기화 =====
function initCalendar() {
    // 모든 렌더링은 initHospitalList에서 처리
}

// ===== 외국계/공기업/공무원 링크 렌더링 =====
function renderRecruitLinks() {
    const sortByName = (a, b) => a.name.localeCompare(b.name, 'ko');

    // 외국계 기업 (ㄱㄴㄷ순)
    const foreignGrid = document.getElementById('foreign-links-grid');
    foreignGrid.innerHTML = otherEmployers.filter(e => e.category === '외국계기업').sort(sortByName).map(emp => `
        <a href="${emp.applyUrl}" target="_blank" class="recruit-link-item">
            <div class="recruit-icon foreign"><i class="fas fa-globe"></i></div>
            <div class="recruit-info">
                <span class="recruit-name">${emp.name}</span>
                <span class="recruit-region">${emp.roles[0]}</span>
            </div>
        </a>
    `).join('');

    // 공기업 (ㄱㄴㄷ순)
    const publicGrid = document.getElementById('public-links-grid');
    publicGrid.innerHTML = otherEmployers.filter(e => e.category === '공기업').sort(sortByName).map(emp => `
        <a href="${emp.applyUrl}" target="_blank" class="recruit-link-item">
            <div class="recruit-icon public"><i class="fas fa-landmark"></i></div>
            <div class="recruit-info">
                <span class="recruit-name">${emp.name}</span>
                <span class="recruit-region">${emp.roles[0]}</span>
            </div>
        </a>
    `).join('');

    // 공무원 (ㄱㄴㄷ순)
    const govGrid = document.getElementById('gov-links-grid');
    govGrid.innerHTML = otherEmployers.filter(e => e.category === '공무원').sort(sortByName).map(emp => `
        <a href="${emp.applyUrl}" target="_blank" class="recruit-link-item">
            <div class="recruit-icon gov"><i class="fas fa-shield-halved"></i></div>
            <div class="recruit-info">
                <span class="recruit-name">${emp.name}</span>
                <span class="recruit-region">${emp.roles[0]}</span>
            </div>
        </a>
    `).join('');

    // 국내 의료기기 (ㄱㄴㄷ순)
    const domesticGrid = document.getElementById('domestic-links-grid');
    domesticGrid.innerHTML = otherEmployers.filter(e => e.category === '국내의료기기').sort(sortByName).map(emp => `
        <a href="${emp.applyUrl}" target="_blank" class="recruit-link-item">
            <div class="recruit-icon" style="background:#e0f2fe;"><i class="fas fa-microscope" style="color:#0369a1;"></i></div>
            <div class="recruit-info">
                <span class="recruit-name">${emp.name}</span>
                <span class="recruit-region">${emp.roles[0]}</span>
            </div>
        </a>
    `).join('');

    // 대학원 (ㄱㄴㄷ순)
    const gradGrid = document.getElementById('grad-links-grid');
    gradGrid.innerHTML = graduateSchools.sort((a,b) => a.name.localeCompare(b.name,'ko')).map(school => `
        <a href="${school.url}" target="_blank" class="recruit-link-item">
            <div class="recruit-icon" style="background:#fef3c7;"><i class="fas fa-graduation-cap" style="color:#d97706;"></i></div>
            <div class="recruit-info">
                <span class="recruit-name">${school.name}</span>
                <span class="recruit-region">대학원 홈페이지</span>
            </div>
        </a>
    `).join('');
}

// ===== 병원 목록 초기화 =====
function initHospitalList() {
    renderHospitalCards(hospitalData);
    renderRecruitLinks();

    document.getElementById('hospital-search').addEventListener('input', filterHospitals);
    document.getElementById('region-filter').addEventListener('change', filterHospitals);
}

// ===== 채용공고 모달 =====
function showJobModal(hospital) {
    const modal = document.getElementById('job-modal');
    const modalBody = document.getElementById('modal-body');
    
    let statusClass = 'status-upcoming';
    let statusText = '예정';
    if (hospital.status === 'recruiting') {
        statusClass = 'status-recruiting';
        statusText = '접수중';
    } else if (hospital.status === 'closed') {
        statusClass = 'status-closed';
        statusText = '마감';
    }

    modalBody.innerHTML = `
        <h3>${hospital.name} 방사선사 채용</h3>
        <div class="info-row">
            <span class="info-label">상태</span>
            <span class="info-value"><span class="status-badge ${statusClass}">${statusText}</span></span>
        </div>
        <div class="info-row">
            <span class="info-label">지역</span>
            <span class="info-value">${hospital.region}</span>
        </div>
        <div class="info-row">
            <span class="info-label">접수기간</span>
            <span class="info-value">${hospital.recruitSchedule.start} ~ ${hospital.recruitSchedule.end}</span>
        </div>
        <div class="info-row">
            <span class="info-label">결과발표</span>
            <span class="info-value">${hospital.recruitSchedule.announce}</span>
        </div>
        <hr style="margin: 1rem 0; border: none; border-top: 1px solid #e5e7eb;">
        <div class="info-row">
            <span class="info-label">인재상</span>
            <span class="info-value">${hospital.talent}</span>
        </div>
        <div class="info-row" style="flex-direction: column; gap: 0.3rem;">
            <span class="info-label">우대요건</span>
            <ul style="list-style: disc; padding-left: 1.5rem; font-size: 0.85rem; color: #374151;">
                ${hospital.preferences.map(p => `<li>${p}</li>`).join('')}
            </ul>
        </div>
        <div class="info-row" style="flex-direction: column; gap: 0.3rem;">
            <span class="info-label">자소서 양식</span>
            <ul style="list-style: decimal; padding-left: 1.5rem; font-size: 0.85rem; color: #374151;">
                ${hospital.coverLetterFormat.map(f => `<li>${f}</li>`).join('')}
            </ul>
        </div>
        <a href="${hospital.applyUrl}" target="_blank" class="btn-apply">
            <i class="fas fa-external-link-alt"></i> 채용공고 바로가기
        </a>
    `;

    modal.classList.remove('hidden');

    // 모달 닫기
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    closeBtn.onclick = () => modal.classList.add('hidden');
    overlay.onclick = () => modal.classList.add('hidden');
}

function filterHospitals() {
    const search = document.getElementById('hospital-search').value.toLowerCase();
    const region = document.getElementById('region-filter').value;

    let filtered = hospitalData;
    
    if (search) {
        filtered = filtered.filter(h => h.name.toLowerCase().includes(search));
    }
    
    if (region !== 'all') {
        filtered = filtered.filter(h => h.region === region);
    }

    renderHospitalCards(filtered);
}

function renderHospitalCards(hospitals) {
    const container = document.getElementById('hospital-list');
    
    if (hospitals.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#6b7280; padding:2rem;">검색 결과가 없습니다.</p>';
        return;
    }

    // 지역별 그룹핑
    const regionOrder = ['서울','경기','인천','부산','대구','대전','광주','울산','강원','충북','충남','전북','전남','경북','경남','제주'];
    const grouped = {};
    hospitals.forEach(h => {
        if (!grouped[h.region]) grouped[h.region] = [];
        grouped[h.region].push(h);
    });

    let html = '';
    regionOrder.forEach(region => {
        if (!grouped[region] || grouped[region].length === 0) return;
        html += `<div class="region-group">
            <h4 class="region-group-title"><i class="fas fa-map-marker-alt"></i> ${region} (${grouped[region].length})</h4>
            <div class="recruit-grid-full">
                ${grouped[region].map(hospital => `
                    <a href="${hospital.applyUrl}" target="_blank" class="recruit-link-item">
                        <div class="recruit-icon"><i class="fas fa-hospital"></i></div>
                        <div class="recruit-info">
                            <span class="recruit-name">${hospital.name}</span>
                            <span class="recruit-region">채용 페이지 바로가기</span>
                        </div>
                    </a>
                `).join('')}
            </div>
        </div>`;
    });

    container.innerHTML = html;
}

// ===== 자기소개서 탭 =====
function initCoverLetter() {
    // 병원 선택 옵션 채우기
    const targetSelect = document.getElementById('target-hospital');
    hospitalData.forEach(h => {
        const option = document.createElement('option');
        option.value = h.id;
        option.textContent = `${h.name} (${h.region})`;
        targetSelect.appendChild(option);
    });

    // 스펙 저장 버튼
    document.getElementById('save-spec').addEventListener('click', saveSpecs);

    // 스펙 초기화 버튼
    document.getElementById('reset-spec').addEventListener('click', resetSpecs);

    // 토픽 추천 버튼
    document.getElementById('generate-topics').addEventListener('click', showTopics);

    // 자기소개서 생성 버튼
    document.getElementById('generate-cl').addEventListener('click', generateCL);

    // 복사 버튼
    document.getElementById('copy-draft').addEventListener('click', copyDraft);

    // 전체 재생성 버튼
    document.getElementById('regenerate-all').addEventListener('click', () => {
        regenerateAll();
    });

    // 사용 가이드
    initGuideModal();
}

function initGuideModal() {
    const modal = document.getElementById('guide-modal');
    const slides = modal.querySelectorAll('.guide-slide');
    const dots = modal.querySelectorAll('.guide-dot');
    const prevBtn = document.getElementById('guide-prev');
    const nextBtn = document.getElementById('guide-next');
    let currentStep = 0;

    // 비밀번호 미인증 시 자동으로 가이드 표시
    if (sessionStorage.getItem('authenticated') !== 'true' && !sessionStorage.getItem('guideSeen')) {
        setTimeout(() => {
            modal.classList.remove('hidden');
            sessionStorage.setItem('guideSeen', 'true');
        }, 500);
    }

    document.getElementById('show-guide-btn').addEventListener('click', () => {
        currentStep = 0;
        updateSlide();
        modal.classList.remove('hidden');
    });

    document.getElementById('close-guide').addEventListener('click', () => modal.classList.add('hidden'));
    modal.querySelector('.modal-overlay').addEventListener('click', () => modal.classList.add('hidden'));

    prevBtn.addEventListener('click', () => { if (currentStep > 0) { currentStep--; updateSlide(); } });
    nextBtn.addEventListener('click', () => {
        if (currentStep < slides.length - 1) { currentStep++; updateSlide(); }
        else { modal.classList.add('hidden'); }
    });

    function updateSlide() {
        slides.forEach((s, i) => s.classList.toggle('active', i === currentStep));
        dots.forEach((d, i) => d.classList.toggle('active', i === currentStep));
        prevBtn.disabled = currentStep === 0;
        nextBtn.innerHTML = currentStep === slides.length - 1 
            ? '닫기 <i class="fas fa-check"></i>' 
            : '다음 <i class="fas fa-arrow-right"></i>';
    }
}

function saveSpecs() {
    // 구조화된 데이터 저장
    const data = {
        school: document.getElementById('spec-school').value.trim(),
        major: document.getElementById('spec-major').value.trim(),
        gpa: document.getElementById('spec-gpa').value.trim(),
        rank: document.getElementById('spec-rank').value.trim(),
        rankTotal: document.getElementById('spec-rank-total').value.trim(),
        minor: document.getElementById('spec-minor').value.trim(),
        langs: Array.from(document.querySelectorAll('.lang-item')).map(row => {
            const inputs = row.querySelectorAll('input');
            return { name: inputs[0].value.trim(), score: inputs[1].value.trim(), total: inputs[2].value.trim() };
        }).filter(l => l.name),
        certs: Array.from(document.querySelectorAll('.cert-item')).map(row => {
            const inputs = row.querySelectorAll('input');
            return { name: inputs[0].value.trim(), date: inputs[1].value.trim() };
        }).filter(c => c.name),
        clinicals: Array.from(document.querySelectorAll('.clinical-item input')).map(i => i.value.trim()).filter(v => v),
        researches: Array.from(document.querySelectorAll('.research-item input')).map(i => i.value.trim()).filter(v => v),
        activities: Array.from(document.querySelectorAll('.activity-item input')).map(i => i.value.trim()).filter(v => v),
        globals: Array.from(document.querySelectorAll('.global-item input')).map(i => i.value.trim()).filter(v => v),
        motivation: document.getElementById('spec-motivation').value.trim(),
        hobby: document.getElementById('spec-hobby').value.trim(),
        specialty: document.getElementById('spec-specialty').value.trim(),
        motto: document.getElementById('spec-motto').value.trim()
    };
    localStorage.setItem('userSpecsV2', JSON.stringify(data));
    
    const btn = document.getElementById('save-spec');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> 저장 완료!';
    btn.style.background = '#059669';
    setTimeout(() => { btn.innerHTML = originalText; btn.style.background = ''; }, 2000);
}

function resetSpecs() {
    if (confirm('스펙 정보를 모두 삭제하고 빈 양식으로 초기화할까요?')) {
        localStorage.removeItem('userSpecsV2');
        const emptyData = { school:'',major:'',gpa:'',rank:'',rankTotal:'',minor:'',langs:[{name:'',score:'',total:''}],certs:[{name:'',date:''}],clinicals:[''],researches:[''],activities:[''],motivation:'' };
        localStorage.setItem('userSpecsV2', JSON.stringify(emptyData));
        loadSavedSpecs();
        const btn = document.getElementById('reset-spec');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> 초기화 완료!';
        setTimeout(() => { btn.innerHTML = originalText; }, 2000);
    }
}

// ===== 항목별 경험 선택 =====
function showTopics() {
    const hospitalId = document.getElementById('target-hospital').value;
    if (!hospitalId) { alert('병원을 먼저 선택해주세요.'); return; }

    const hospital = hospitalData.find(h => h.id === parseInt(hospitalId));
    const specs = getSpecsFromForm();

    // 내 경험 목록 생성
    const myExperiences = buildExperienceList(specs);

    // 자소서 항목별 카드 생성
    const container = document.getElementById('item-topic-list');
    container.innerHTML = hospital.coverLetterFormat.map((item, idx) => {
        const title = item.replace(/^\d+\.\s*/, '');
        const relevantExps = getRelevantExperiences(title, myExperiences, hospital);
        
        return `
            <div class="item-topic-card" data-item-idx="${idx}">
                <h5><span class="item-number">${idx+1}</span> ${title}</h5>
                <div class="exp-options">
                    ${relevantExps.map((exp, eIdx) => `
                        <label class="exp-option" data-item="${idx}" data-exp="${eIdx}">
                            <input type="radio" name="item-${idx}" value="${eIdx}">
                            <span class="exp-option-text">${exp.text}</span>
                        </label>
                    `).join('')}
                    <label class="exp-option exp-option-custom" data-item="${idx}" data-exp="custom">
                        <input type="radio" name="item-${idx}" value="custom">
                        <span class="exp-option-text">직접 입력</span>
                    </label>
                </div>
                <input type="text" class="custom-exp-input hidden" data-item="${idx}" placeholder="강조할 경험을 직접 입력하세요">
            </div>
        `;
    }).join('');

    // 라디오 선택 이벤트
    container.querySelectorAll('.exp-option').forEach(opt => {
        opt.addEventListener('click', (e) => {
            if (e.target.type === 'radio' || e.target.type === 'text') return;
            const radio = opt.querySelector('input[type="radio"]');
            radio.checked = true;
            radio.dispatchEvent(new Event('change'));
        });
        opt.querySelector('input[type="radio"]').addEventListener('change', (e) => {
            const card = opt.closest('.item-topic-card');
            card.querySelectorAll('.exp-option').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
            // 직접 입력 필드 토글
            const customInput = card.querySelector('.custom-exp-input');
            if (e.target.value === 'custom') {
                customInput.classList.remove('hidden');
                customInput.focus();
            } else {
                customInput.classList.add('hidden');
            }
        });
    });

    document.getElementById('topic-section').classList.remove('hidden');
    document.getElementById('cl-result').classList.add('hidden');
}

function buildExperienceList(specs) {
    const exps = [];
    if (specs.clinical) {
        specs.clinical.split(',').forEach(c => {
            if (c.trim()) exps.push({ category: 'clinical', text: c.trim() });
        });
    }
    if (specs.research) {
        specs.research.split(',').forEach(r => {
            if (r.trim()) exps.push({ category: 'research', text: r.trim() });
        });
    }
    if (specs.activities) {
        specs.activities.split(',').forEach(a => {
            if (a.trim()) exps.push({ category: 'activity', text: a.trim() });
        });
    }
    if (specs.language) {
        specs.language.split(',').forEach(l => {
            if (l.trim()) exps.push({ category: 'global', text: l.trim() });
        });
    }
    if (specs.certifications) {
        exps.push({ category: 'cert', text: specs.certifications });
    }
    if (specs.education) {
        exps.push({ category: 'education', text: specs.education });
    }
    return exps;
}

function getRelevantExperiences(title, allExps, hospital) {
    const t = title.toLowerCase();
    let relevant = [];

    if (t.includes('지원동기') || t.includes('포부')) {
        relevant = allExps.filter(e => e.category === 'clinical' || e.category === 'research');
        relevant.push({ category: 'value', text: `${hospital.name}의 인재상("${hospital.talent.substring(0,25)}...")에 공감` });
    } else if (t.includes('성장과정') || t.includes('자기소개')) {
        relevant = allExps.filter(e => e.category === 'education' || e.category === 'activity');
    } else if (t.includes('역량') || t.includes('경험') || t.includes('전문성') || t.includes('직무')) {
        relevant = allExps.filter(e => e.category === 'clinical' || e.category === 'research' || e.category === 'cert');
    } else if (t.includes('협업') || t.includes('팀워크') || t.includes('소통') || t.includes('대인')) {
        relevant = allExps.filter(e => e.category === 'activity');
    } else if (t.includes('계획') || t.includes('비전') || t.includes('입사 후') || t.includes('목표')) {
        relevant = allExps.filter(e => e.category === 'research' || e.category === 'global');
        relevant.push({ category: 'vision', text: "전문방사선사 자격 취득 및 심화 역량 개발" });
    } else if (t.includes('가치관') || t.includes('윤리') || t.includes('환자') || t.includes('인성') || t.includes('봉사')) {
        relevant = allExps.filter(e => e.category === 'activity' && (e.text.includes('봉사') || e.text.includes('RCY') || e.text.includes('적십자')));
        relevant.push({ category: 'value', text: "ALARA 원칙 준수 및 환자 안전 최우선 가치관" });
    } else if (t.includes('도전') || t.includes('성취')) {
        relevant = allExps.filter(e => e.category === 'research' || e.category === 'cert');
    } else {
        relevant = allExps.slice(0, 5);
    }

    // 최소 3개, 최대 6개
    if (relevant.length < 3) {
        const extras = allExps.filter(e => !relevant.includes(e)).slice(0, 3 - relevant.length);
        relevant = relevant.concat(extras);
    }
    return relevant.slice(0, 6);
}

// ===== 자기소개서 생성 (항목별 경험 기반) =====
function generateCL() {
    const hospitalId = document.getElementById('target-hospital').value;
    if (!hospitalId) { alert('병원을 선택해주세요.'); return; }

    const hospital = hospitalData.find(h => h.id === parseInt(hospitalId));
    const specs = getSpecsFromForm();
    const hasSpecs = Object.values(specs).some(v => v.length > 0);
    if (!hasSpecs) { alert('스펙 정보를 최소 1개 이상 입력해주세요.'); return; }

    // 각 항목별 선택된 경험 수집
    const selectedExps = [];
    document.querySelectorAll('.item-topic-card').forEach(card => {
        const selected = card.querySelector('input[type="radio"]:checked');
        if (!selected) {
            selectedExps.push('');
        } else if (selected.value === 'custom') {
            // 직접 입력
            const customInput = card.querySelector('.custom-exp-input');
            selectedExps.push(customInput ? customInput.value.trim() : '');
        } else {
            const expText = selected.closest('.exp-option').querySelector('.exp-option-text').textContent;
            selectedExps.push(expText);
        }
    });

    const { appealPoints, draft } = generateCoverLetter(hospital, specs, selectedExps);

    // 매력 포인트 표시
    document.getElementById('appeal-list').innerHTML = appealPoints.map(point => `
        <div class="appeal-item">
            <i class="fas ${point.icon}"></i>
            <span>${point.text}</span>
        </div>
    `).join('');

    // 자기소개서 초안 - 문장별 편집 가능하게
    renderEditableDraft(draft, hospital, specs, selectedExps);

    document.getElementById('cl-result').classList.remove('hidden');
}

function renderEditableDraft(draft, hospital, specs, topics) {
    const container = document.getElementById('draft-content');
    container.innerHTML = draft.map((section, sIdx) => {
        const sentences = splitSentences(section.content);
        return `
            <div class="draft-section" data-section="${sIdx}">
                <h5>${section.title}</h5>
                ${sentences.map((sent, sentIdx) => `
                    <div class="sentence-line" data-section="${sIdx}" data-sent="${sentIdx}">
                        <span class="sent-text">${sent}</span>
                        <div class="sentence-actions">
                            <button class="sent-btn sent-btn-edit" onclick="editSentence(${sIdx},${sentIdx})">수정</button>
                            <button class="sent-btn sent-btn-regen" onclick="regenSentence(${sIdx},${sentIdx})">재생성</button>
                            <button class="sent-btn sent-btn-delete" onclick="deleteSentence(${sIdx},${sentIdx})">삭제</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }).join('');

    // 전역에 현재 draft 저장
    window._currentDraft = draft;
    window._currentHospital = hospital;
    window._currentSpecs = specs;
    window._currentTopics = topics;
}

function splitSentences(text) {
    // 마침표/물음표/느낌표 뒤에서 분리하되 빈 문장 제거
    return text.split(/(?<=[.?!])\s+/).filter(s => s.trim().length > 0);
}

function editSentence(sIdx, sentIdx) {
    const line = document.querySelector(`.sentence-line[data-section="${sIdx}"][data-sent="${sentIdx}"]`);
    const currentText = line.querySelector('.sent-text').textContent;
    line.classList.add('editing');
    line.innerHTML = `
        <textarea class="sentence-edit-area">${currentText}</textarea>
        <div class="sentence-edit-btns">
            <button class="sent-btn sent-btn-save" onclick="saveSentence(${sIdx},${sentIdx})">저장</button>
            <button class="sent-btn sent-btn-cancel" onclick="cancelEdit(${sIdx},${sentIdx})">취소</button>
        </div>
    `;
}

function saveSentence(sIdx, sentIdx) {
    const line = document.querySelector(`.sentence-line[data-section="${sIdx}"][data-sent="${sentIdx}"]`);
    const newText = line.querySelector('.sentence-edit-area').value.trim();
    if (!newText) { deleteSentence(sIdx, sentIdx); return; }
    
    line.classList.remove('editing');
    line.innerHTML = `
        <span class="sent-text">${newText}</span>
        <div class="sentence-actions">
            <button class="sent-btn sent-btn-edit" onclick="editSentence(${sIdx},${sentIdx})">수정</button>
            <button class="sent-btn sent-btn-regen" onclick="regenSentence(${sIdx},${sentIdx})">재생성</button>
            <button class="sent-btn sent-btn-delete" onclick="deleteSentence(${sIdx},${sentIdx})">삭제</button>
        </div>
    `;
}

function cancelEdit(sIdx, sentIdx) {
    // 재렌더링
    renderEditableDraft(window._currentDraft, window._currentHospital, window._currentSpecs, window._currentTopics);
}

function deleteSentence(sIdx, sentIdx) {
    const line = document.querySelector(`.sentence-line[data-section="${sIdx}"][data-sent="${sentIdx}"]`);
    line.remove();
}

function regenSentence(sIdx, sentIdx) {
    const line = document.querySelector(`.sentence-line[data-section="${sIdx}"][data-sent="${sentIdx}"]`);
    const hospital = window._currentHospital;
    const specs = window._currentSpecs;
    const draft = window._currentDraft;
    
    // 해당 섹션의 주제를 파악하여 맥락에 맞는 문장 생성
    const sectionTitle = draft[sIdx].title.toLowerCase();
    const alternatives = getContextualAlternatives(sectionTitle, hospital, specs);
    const newSent = alternatives[Math.floor(Math.random() * alternatives.length)];
    
    line.querySelector('.sent-text').textContent = newSent;
    line.style.background = '#d1fae5';
    setTimeout(() => { line.style.background = ''; }, 1000);
}

function getContextualAlternatives(sectionTitle, hospital, specs) {
    // 지원동기/포부
    if (sectionTitle.includes('지원동기') || sectionTitle.includes('포부')) {
        return [
            `${hospital.name}이 추구하는 "${hospital.talent.substring(0,20)}..."의 가치에 깊이 공감하며, 이곳에서 전문 방사선사로 성장하고자 지원합니다.`,
            `환자 한 분 한 분께 정확하고 안전한 영상검사를 제공하는 것이 저의 핵심 목표이며, ${hospital.name}에서 이를 실현하고 싶습니다.`,
            `${hospital.name}의 첨단 의료장비와 체계적인 교육 시스템 속에서 최고의 방사선사로 성장할 수 있다고 확신합니다.`,
            specs.clinical ? `${specs.clinical.split(',')[0]} 경험에서 느낀 대학병원의 전문성과 팀워크에 감동받아, ${hospital.name}에서 그 일원이 되고자 합니다.` : `임상 현장에서의 경험이 ${hospital.name} 지원의 결정적 동기가 되었습니다.`,
            `입사 후 3년 내 전문 분야(CT/MRI)를 확립하고, 5년 내 후배를 이끄는 선배 방사선사로 성장하겠습니다.`,
            `${hospital.name}의 연구 중심 환경에서 임상과 학술을 겸비한 방사선사가 되고자 합니다.`,
            specs.motivation ? `저의 핵심 가치인 '${specs.motivation.split(',')[0].trim()}'은 ${hospital.name}의 비전과 정확히 일치합니다.` : `환자 중심 의료라는 가치관이 ${hospital.name}의 방향성과 맞닿아 있습니다.`
        ];
    }
    
    // 성장과정/자기소개
    if (sectionTitle.includes('성장과정') || sectionTitle.includes('자기소개') || sectionTitle.includes('자기소개')) {
        return [
            specs.education ? `${specs.education.split(',')[0]}에서 방사선학의 기초부터 응용까지 체계적으로 학습하였습니다.` : `대학에서 방사선학의 이론과 실무를 균형있게 학습하였습니다.`,
            `어릴 때부터 과학과 의학에 관심이 있었고, 방사선학은 이 두 분야를 결합한 최적의 선택이었습니다.`,
            `대학 생활 동안 학업뿐 아니라 다양한 대내외 활동을 통해 균형 잡힌 인재로 성장하였습니다.`,
            specs.activities ? `${specs.activities.split(',')[0]} 활동은 저의 협업 능력과 책임감을 키워준 중요한 경험입니다.` : `동아리와 봉사활동을 통해 의료인으로서의 기본 소양을 갖추었습니다.`,
            `항상 '왜?'라는 질문을 던지며 단순 암기가 아닌 원리를 이해하려는 학습 태도로 전공 상위 성적을 유지할 수 있었습니다.`,
            `다양한 경험 속에서 '환자를 위한 정확한 영상'이라는 방사선사의 본질을 깨닫게 되었습니다.`
        ];
    }
    
    // 역량/경험/전문성
    if (sectionTitle.includes('역량') || sectionTitle.includes('경험') || sectionTitle.includes('전문성') || sectionTitle.includes('강점') || sectionTitle.includes('직무')) {
        return [
            specs.certifications ? `${specs.certifications.split(',')[0]} 자격을 바탕으로 즉시 실무에 투입될 수 있는 준비가 되어 있습니다.` : `전공 교과의 우수한 이수 성적이 직무 역량의 기반이 됩니다.`,
            specs.clinical ? `${specs.clinical.split(',')[0]} 경험을 통해 촬영 프로토콜과 환자 응대를 직접 체득하였습니다.` : `실습 경험을 통해 이론을 실무에 적용하는 능력을 길렀습니다.`,
            specs.research ? `${specs.research.split(',')[0]}에 참여하며 영상 분석 능력과 데이터 기반 사고력을 길렀습니다.` : `학술 활동을 통해 최신 의료영상 기술 트렌드를 꾸준히 파악하고 있습니다.`,
            `방사선 물리학, 영상해부학, 장비공학 등 전공 지식을 실습과 연결하여 체계적으로 역량을 쌓았습니다.`,
            `CT 재구성 알고리즘, MRI 시퀀스 원리 등 장비의 근본 원리를 이해하고 있어 문제 상황에서의 대처 능력이 뛰어납니다.`,
            `PACS/RIS 시스템 운용 경험과 영상 QC 지식을 갖추고 있어 디지털 의료 환경에 빠르게 적응할 수 있습니다.`,
            specs.language ? `${specs.language.split(',')[0]}을 보유하여 외국인 환자 응대 및 해외 저널 학습에 강점이 있습니다.` : `지속적인 자기개발로 직무 관련 최신 지식을 업데이트하고 있습니다.`
        ];
    }
    
    // 협업/팀워크/소통
    if (sectionTitle.includes('협업') || sectionTitle.includes('팀워크') || sectionTitle.includes('소통') || sectionTitle.includes('대인')) {
        return [
            specs.activities ? `${specs.activities.split(',')[0]} 활동에서 팀장으로서 구성원의 의견을 조율하고 합의를 이끌어낸 경험이 있습니다.` : `다양한 팀 활동에서 조율자 역할을 수행하며 소통 능력을 길렀습니다.`,
            `방사선과는 의사, 간호사, 다른 방사선사와 긴밀히 협업해야 하는 부서임을 실습에서 체감했습니다.`,
            `의견 충돌 상황에서 상대방의 입장을 먼저 경청한 후 대안을 제시하는 습관을 갖고 있습니다.`,
            `멘토멘티 팀장 경험을 통해 구성원 각자의 강점을 파악하고 역할을 배분하는 리더십을 발휘하였습니다.`,
            `환자와의 소통에서도 검사 과정을 쉬운 말로 설명하여 불안감을 줄이는 것이 중요하다고 생각합니다.`,
            `동료와 적극적으로 피드백을 주고받으며 함께 성장하는 조직문화에 기여하겠습니다.`
        ];
    }
    
    // 가치관/윤리/환자안전
    if (sectionTitle.includes('가치관') || sectionTitle.includes('윤리') || sectionTitle.includes('환자 안전') || sectionTitle.includes('인성')) {
        return [
            `ALARA 원칙(합리적으로 달성 가능한 한 낮게)을 철저히 준수하여 불필요한 환자 피폭을 방지하겠습니다.`,
            `영상의 질과 환자 선량 사이의 균형을 항상 고민하며, 최적의 촬영 조건을 설정하는 것이 방사선사의 전문성이라 생각합니다.`,
            `환자 확인(이름, 생년월일, ID) 절차를 절대 생략하지 않는 것이 의료사고 예방의 첫걸음입니다.`,
            `실습 중 환자 한 분이 불안해하셨을 때 검사 과정을 차분히 설명드려 감사 인사를 받은 경험이 환자 중심 마인드의 중요성을 일깨워주었습니다.`,
            specs.activities ? `봉사활동 경험은 '환자 입장에서 생각하기'를 실천하는 데 큰 밑거름이 되었습니다.` : `환자의 입장에서 검사 과정의 불편함을 최소화하는 것이 방사선사의 책임입니다.`,
            `의료윤리와 개인정보 보호를 준수하는 것은 선택이 아닌 의료인의 기본 의무라고 생각합니다.`
        ];
    }
    
    // 계획/비전/입사 후
    if (sectionTitle.includes('계획') || sectionTitle.includes('비전') || sectionTitle.includes('입사 후') || sectionTitle.includes('포부')) {
        return [
            `입사 초기에는 ${hospital.name}의 촬영 프로토콜과 업무 시스템을 빠르게 습득하는 데 집중하겠습니다.`,
            `3년 내 CT 또는 MRI 전문 파트를 맡을 수 있는 역량을 갖추겠습니다.`,
            `장기적으로 전문방사선사 자격을 취득하고, 학회 활동을 통해 학술적으로도 기여하겠습니다.`,
            `후배 방사선사의 멘토 역할을 수행하며 ${hospital.name}의 교육 문화에 기여하고 싶습니다.`,
            specs.research ? `연구 역량을 살려 임상 프로토콜 개선이나 영상 품질 향상 프로젝트에 참여하겠습니다.` : `끊임없이 학습하여 새로운 장비와 기술에 빠르게 적응하는 방사선사가 되겠습니다.`,
            `궁극적으로는 ${hospital.name}을 대표하는 방사선사로서 환자와 동료 모두에게 신뢰받는 전문가가 되겠습니다.`
        ];
    }
    
    // 도전/성취
    if (sectionTitle.includes('도전') || sectionTitle.includes('성취')) {
        return [
            specs.research ? `처음 접하는 연구 주제에 도전하여 학회 발표까지 이끌어낸 경험이 자신감의 원천입니다.` : `새로운 분야에 도전하는 것을 두려워하지 않습니다.`,
            specs.certifications ? `다양한 자격증 취득 과정에서 체계적 학습 계획 수립과 실행의 중요성을 배웠습니다.` : `목표를 세우면 끝까지 해내는 끈기가 저의 강점입니다.`,
            `실패를 경험으로 전환하는 자세로, 어떤 어려움 속에서도 교훈을 찾아 성장의 발판으로 삼겠습니다.`,
            `드론 응급대응 시스템 같은 생소한 분야에도 적극 참여하여 시야를 넓힌 경험이 있습니다.`,
            `목표를 향해 꾸준히 노력한 결과 학점 4.37/4.5를 유지할 수 있었습니다.`
        ];
    }
    
    // 장단점/성격
    if (sectionTitle.includes('장단점') || sectionTitle.includes('성격')) {
        return [
            `꼼꼼함이 장점으로, 촬영 전 환자 정보와 조건을 반드시 더블 체크합니다.`,
            `책임감이 강하여 맡은 업무는 끝까지 완수하되, 혼자 안고 가지 않고 필요할 때 도움을 요청할 줄 압니다.`,
            `때로 완벽을 추구하다 시간이 걸리는 단점이 있으나, 우선순위를 정하는 연습으로 보완하고 있습니다.`,
            `새로운 환경에 빠르게 적응하는 유연성과 긍정적 태도가 저의 강점입니다.`,
            `비판을 성장의 기회로 받아들이며, 피드백을 통해 지속적으로 개선하는 자세를 갖고 있습니다.`
        ];
    }

    // 기본 (위에 해당 안 되는 경우)
    return [
        `${hospital.name}의 인재상에 부합하는 역량을 갖추기 위해 끊임없이 노력해왔습니다.`,
        `전문성과 인성을 균형 있게 발전시키며 환자와 동료에게 신뢰받는 방사선사가 되겠습니다.`,
        `${hospital.name}에서의 경험을 바탕으로 방사선사로서의 전문적 성장을 이루겠습니다.`,
        specs.motivation ? `'${specs.motivation.split(',')[0].trim()}'이라는 가치를 ${hospital.name}에서 실현하겠습니다.` : `환자를 위한 따뜻하고 정확한 의료영상 서비스를 제공하겠습니다.`,
        `매일 조금씩 성장하는 방사선사가 되어 ${hospital.name}의 의료 발전에 기여하겠습니다.`
    ];
}

function copyDraft() {
    const container = document.getElementById('draft-content');
    const sections = container.querySelectorAll('.draft-section');
    const text = Array.from(sections).map(section => {
        const title = section.querySelector('h5').textContent;
        const sentences = Array.from(section.querySelectorAll('.sent-text')).map(s => s.textContent).join(' ');
        return `[${title}]\n${sentences}\n`;
    }).join('\n');

    navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById('copy-draft');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> 복사 완료!';
        setTimeout(() => { btn.innerHTML = originalText; }, 2000);
    });
}

function regenerateAll() {
    const hospital = window._currentHospital;
    const specs = window._currentSpecs;
    const topics = window._currentTopics;
    if (!hospital || !specs) { alert('먼저 자기소개서를 생성해주세요.'); return; }

    // 각 섹션의 모든 문장을 재생성
    const draft = window._currentDraft;
    draft.forEach((section, sIdx) => {
        const sectionTitle = section.title.toLowerCase();
        const alts = getContextualAlternatives(sectionTitle, hospital, specs);
        // 3~5개 문장을 랜덤 조합
        const count = 3 + Math.floor(Math.random() * 2);
        const shuffled = alts.sort(() => Math.random() - 0.5).slice(0, count);
        section.content = shuffled.join(' ');
    });

    renderEditableDraft(draft, hospital, specs, topics);
    
    // 시각적 피드백
    const container = document.getElementById('draft-content');
    container.style.background = '#d1fae5';
    setTimeout(() => { container.style.background = ''; }, 800);
}

const defaultSpecs = {
    school: "강원대학교", major: "방사선학과", gpa: "4.37", rank: "", rankTotal: "36", minor: "헬스케어융합전공",
    langs: [{name:"TOEIC", score:"850", total:"990"}],
    certs: [
        {name:"방사선사 면허",date:"예정"},{name:"서비스경영자격1급",date:"21.12.16"},
        {name:"텔레마케팅관리사",date:"23.06.09"},{name:"전산회계운용사2급",date:"25.03.18"},
        {name:"한국사1급",date:"25.08.22"},{name:"컴퓨터활용능력2급",date:"26.03.11"}
    ],
    clinicals: [
        "삼성서울병원 의료기사 멘토링 수료(학생팀장)",
        "순천향대 부천병원 재난의학센터 서포터즈",
        "한국전기연구원(KERI) 학부연구생 - 영상유도장치 이미지 필터링 알고리즘 연구"
    ],
    researches: [
        "한국방사선학회 춘계학술대회 우수상 (CT bilateral filter 노이즈 제거 연구)",
        "한국물리학회 강원지부 포스터발표 (CT 노이즈 감소 필터 연구)",
        "방사선 인공지능 융합 학술동아리 에일론 부회장",
        "2026 AWS Healthcare AI Jumpstart 수료"
    ],
    activities: [
        "RCY 중앙동아리 봉사부장 (봉사 250시간)",
        "대한적십자사 전국협의회 국제대표",
        "EAYN committee member",
        "한국보건의료정보원(KHIS) 서포터즈 4기 팀장",
        "멘토멘티 팀장 다수 (우수팀 선정)",
        "지역문제해결 RIS-ING동아리 팀장",
        "드론 기반 스마트 응급대응 시스템 경진대회 장려상"
    ],
    globals: [
        "중국 광저우 화남이공대학 교환학생",
        "두바이 WHX Dubai 실무 프로젝트 참여",
        "몽골 EAYN 국제회의 참석",
        "RCY 글로벌 리더 프로그램(RGLP) 우수수료"
    ],
    motivation: "환자 중심, 의료영상 AI 융합, 글로벌 역량, 팀워크와 리더십, 봉사정신",
    hobby: "독서, 러닝", specialty: "영상편집, 데이터 분석", motto: "꾸준함이 비범함을 만든다"
};

function loadSavedSpecs() {
    const saved = localStorage.getItem('userSpecsV2');
    const data = saved ? JSON.parse(saved) : defaultSpecs;
    
    document.getElementById('spec-school').value = data.school || '';
    document.getElementById('spec-major').value = data.major || '';
    document.getElementById('spec-gpa').value = data.gpa || '';
    document.getElementById('spec-rank').value = data.rank || '';
    document.getElementById('spec-rank-total').value = data.rankTotal || '';
    document.getElementById('spec-minor').value = data.minor || '';
    document.getElementById('spec-motivation').value = data.motivation || '';

    // 어학
    const langList = document.getElementById('lang-list');
    langList.innerHTML = '';
    (data.langs || [{name:'',score:'',total:''}]).forEach(l => {
        langList.innerHTML += `<div class="spec-row lang-item">
            <input type="text" placeholder="시험명" class="spec-input spec-sm" value="${l.name||''}">
            <input type="text" placeholder="점수" class="spec-input spec-sm" value="${l.score||''}">
            <input type="text" placeholder="만점" class="spec-input spec-sm" value="${l.total||''}">
            <button type="button" class="remove-item-btn" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
        </div>`;
    });

    // 자격증
    const certList = document.getElementById('cert-list');
    certList.innerHTML = '';
    (data.certs || [{name:'',date:''}]).forEach(c => {
        certList.innerHTML += `<div class="spec-row cert-item">
            <input type="text" placeholder="자격증명" class="spec-input" value="${c.name||''}">
            <input type="text" placeholder="취득일" class="spec-input spec-sm" value="${c.date||''}">
            <button type="button" class="remove-item-btn" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
        </div>`;
    });

    // 임상
    const clinicalList = document.getElementById('clinical-list');
    clinicalList.innerHTML = '';
    (data.clinicals || ['']).forEach(c => {
        clinicalList.innerHTML += `<div class="spec-row clinical-item">
            <input type="text" placeholder="기관명 및 내용" class="spec-input" style="flex:1" value="${c||''}">
            <button type="button" class="remove-item-btn" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
        </div>`;
    });

    // 연구
    const researchList = document.getElementById('research-list');
    researchList.innerHTML = '';
    (data.researches || ['']).forEach(r => {
        researchList.innerHTML += `<div class="spec-row research-item">
            <input type="text" placeholder="활동 내용" class="spec-input" style="flex:1" value="${r||''}">
            <button type="button" class="remove-item-btn" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
        </div>`;
    });

    // 활동
    const activityList = document.getElementById('activity-list');
    activityList.innerHTML = '';
    (data.activities || ['']).forEach(a => {
        activityList.innerHTML += `<div class="spec-row activity-item">
            <input type="text" placeholder="활동 내용" class="spec-input" style="flex:1" value="${a||''}">
            <button type="button" class="remove-item-btn" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
        </div>`;
    });

    // 해외경험
    const globalList = document.getElementById('global-list');
    globalList.innerHTML = '';
    (data.globals || ['']).forEach(g => {
        globalList.innerHTML += `<div class="spec-row global-item">
            <input type="text" placeholder="경험 내용" class="spec-input" style="flex:1" value="${g||''}">
            <button type="button" class="remove-item-btn" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
        </div>`;
    });

    // 특기/취미/좌우명
    document.getElementById('spec-hobby').value = data.hobby || '';
    document.getElementById('spec-specialty').value = data.specialty || '';
    document.getElementById('spec-motto').value = data.motto || '';
}

function getSpecsFromForm() {
    const school = document.getElementById('spec-school').value.trim();
    const major = document.getElementById('spec-major').value.trim();
    const gpa = document.getElementById('spec-gpa').value.trim();
    const rank = document.getElementById('spec-rank').value.trim();
    const rankTotal = document.getElementById('spec-rank-total').value.trim();
    const minor = document.getElementById('spec-minor').value.trim();

    const education = `${school} ${major}${minor ? ', 부전공: '+minor : ''} (학점 ${gpa}/4.5${rank ? ', 석차 '+rank+'/'+rankTotal : ''})`;

    const langs = Array.from(document.querySelectorAll('.lang-item')).map(row => {
        const inputs = row.querySelectorAll('input');
        return { name: inputs[0].value.trim(), score: inputs[1].value.trim(), total: inputs[2].value.trim() };
    }).filter(l => l.name);
    const language = langs.map(l => `${l.name} ${l.score}/${l.total}`).join(', ');

    const certs = Array.from(document.querySelectorAll('.cert-item')).map(row => {
        const inputs = row.querySelectorAll('input');
        return { name: inputs[0].value.trim(), date: inputs[1].value.trim() };
    }).filter(c => c.name);
    const certifications = certs.map(c => c.name).join(', ');

    const clinicals = Array.from(document.querySelectorAll('.clinical-item input')).map(i => i.value.trim()).filter(v => v);
    const clinical = clinicals.join(', ');

    const researches = Array.from(document.querySelectorAll('.research-item input')).map(i => i.value.trim()).filter(v => v);
    const research = researches.join(', ');

    const acts = Array.from(document.querySelectorAll('.activity-item input')).map(i => i.value.trim()).filter(v => v);
    const activities = acts.join(', ');

    const globals = Array.from(document.querySelectorAll('.global-item input')).map(i => i.value.trim()).filter(v => v);
    const globalExp = globals.join(', ');

    const motivation = document.getElementById('spec-motivation').value.trim();

    // language에 해외경험도 합침
    const fullLanguage = [language, globalExp].filter(v => v).join(', ');

    return { education, certifications, clinical, research, activities, language: fullLanguage, motivation };
}

// 동적 항목 추가 함수
function addLangItem() {
    document.getElementById('lang-list').innerHTML += `<div class="spec-row lang-item">
        <input type="text" placeholder="시험명" class="spec-input spec-sm">
        <input type="text" placeholder="점수" class="spec-input spec-sm">
        <input type="text" placeholder="만점" class="spec-input spec-sm">
        <button type="button" class="remove-item-btn" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    </div>`;
}
function addCertItem() {
    document.getElementById('cert-list').innerHTML += `<div class="spec-row cert-item">
        <input type="text" placeholder="자격증명" class="spec-input">
        <input type="text" placeholder="취득일" class="spec-input spec-sm">
        <button type="button" class="remove-item-btn" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    </div>`;
}
function addClinicalItem() {
    document.getElementById('clinical-list').innerHTML += `<div class="spec-row clinical-item">
        <input type="text" placeholder="기관명 및 내용" class="spec-input" style="flex:1">
        <button type="button" class="remove-item-btn" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    </div>`;
}
function addResearchItem() {
    document.getElementById('research-list').innerHTML += `<div class="spec-row research-item">
        <input type="text" placeholder="활동 내용" class="spec-input" style="flex:1">
        <button type="button" class="remove-item-btn" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    </div>`;
}
function addActivityItem() {
    document.getElementById('activity-list').innerHTML += `<div class="spec-row activity-item">
        <input type="text" placeholder="활동 내용" class="spec-input" style="flex:1">
        <button type="button" class="remove-item-btn" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    </div>`;
}
function addGlobalItem() {
    document.getElementById('global-list').innerHTML += `<div class="spec-row global-item">
        <input type="text" placeholder="해외 경험 내용" class="spec-input" style="flex:1">
        <button type="button" class="remove-item-btn" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
    </div>`;
}

// ===== 면접준비 탭 =====
function initInterview() {
    // 병원 선택 옵션
    const interviewSelect = document.getElementById('interview-hospital');
    hospitalData.forEach(h => {
        const option = document.createElement('option');
        option.value = h.id;
        option.textContent = `${h.name} (${h.region})`;
        interviewSelect.appendChild(option);
    });

    interviewSelect.addEventListener('change', renderInterviewQuestions);

    // 카테고리 버튼
    const catBtns = document.querySelectorAll('.cat-btn');
    catBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            catBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderInterviewQuestions();
        });
    });

    // 초기 팁 표시
    renderInterviewTips();
    renderDefaultQuestions();
}

function renderInterviewQuestions() {
    const hospitalId = document.getElementById('interview-hospital').value;
    const category = document.querySelector('.cat-btn.active').dataset.cat;
    const container = document.getElementById('interview-questions');

    if (!hospitalId) {
        renderDefaultQuestions();
        return;
    }

    const hospital = hospitalData.find(h => h.id === parseInt(hospitalId));
    const questions = hospital.interviewQuestions?.[category] || defaultInterviewQuestions[category] || [];

    container.innerHTML = `
        <h3 style="margin-bottom:1rem; font-size:1.1rem;">
            ${hospital.name} - ${getCategoryName(category)} 
        </h3>
        ${questions.map((q, idx) => `
            <div class="question-card">
                <div class="q-number">Q${idx + 1}</div>
                <div class="q-text">${q}</div>
                <div class="q-tip">
                    <i class="fas fa-lightbulb" style="color:#d97706;"></i>
                    ${getQuestionTip(category, idx)}
                </div>
            </div>
        `).join('')}
    `;
}

function renderDefaultQuestions() {
    const container = document.getElementById('interview-questions');
    const commonQuestions = [
        "자기소개를 해주세요",
        "방사선사를 선택한 동기는?",
        "본인의 강점과 약점은?",
        "5년 후 본인의 모습은?",
        "환자 안전에 대한 본인의 가치관은?"
    ];

    container.innerHTML = `
        <h3 style="margin-bottom:1rem; font-size:1.1rem;">방사선사 면접 공통 질문</h3>
        ${commonQuestions.map((q, idx) => `
            <div class="question-card">
                <div class="q-number">Q${idx + 1}</div>
                <div class="q-text">${q}</div>
                <div class="q-tip">
                    <i class="fas fa-lightbulb" style="color:#d97706;"></i>
                    ${getDefaultTip(idx)}
                </div>
            </div>
        `).join('')}
    `;
}

function getCategoryName(cat) {
    const names = {
        common: '공통 질문',
        technical: '직무(기술) 질문',
        personality: '인성 질문',
        situation: '상황 질문',
        personal: '개인 질문 (특기/취미/좌우명)'
    };
    return names[cat] || '질문';
}

function getQuestionTip(category, idx) {
    const tips = {
        common: [
            "1분 이내로 핵심만 전달하세요. 이름-학교-지원동기-포부 순서로 구성",
            "병원의 비전/인재상과 본인의 가치관을 연결하여 답변하세요",
            "구체적인 경험이나 에피소드를 곁들여 진정성을 보여주세요"
        ],
        technical: [
            "원리를 설명할 때 단계별로 명확하게 정리하여 답변하세요",
            "이론적 지식과 함께 실습/임상 경험을 언급하면 좋습니다",
            "모르는 내용은 솔직히 인정하되, 학습 의지를 보여주세요"
        ],
        personality: [
            "구체적인 사례와 수치를 들어 답변의 신뢰도를 높이세요",
            "결과보다는 과정에서 배운 점을 강조하세요",
            "약점은 극복 노력과 함께 언급하세요"
        ],
        situation: [
            "환자 안전을 최우선으로 두는 답변을 하세요",
            "매뉴얼/프로토콜 준수를 기본으로 하되 임기응변 능력도 보여주세요",
            "팀워크와 보고체계를 활용하는 답변이 좋습니다"
        ],
        personal: [
            "취미/특기를 직무와 연결하면 좋은 인상을 줍니다 (예: 체력관리→교대근무 적응)",
            "좌우명은 짧게 말한 뒤 관련 경험을 덧붙이세요",
            "본인의 개성을 보여주되, 조직 적합성도 함께 어필하세요"
        ]
    };
    return tips[category]?.[idx % tips[category].length] || "구체적인 사례를 들어 답변하세요";
}

function getDefaultTip(idx) {
    const tips = [
        "1분 이내, 핵심 키워드 3개로 구성하세요 (학교-경험-포부)",
        "환자를 위한 마음 + 구체적 계기를 함께 언급하세요",
        "강점은 직무와 연결, 약점은 개선 노력과 함께 답변하세요",
        "현실적이면서도 성장 의지가 보이는 계획을 제시하세요",
        "ALARA 원칙과 구체적 실천 방법을 함께 언급하세요"
    ];
    return tips[idx] || "구체적인 사례를 들어 답변하세요";
}

function renderInterviewTips() {
    const container = document.getElementById('interview-tips-content');
    container.innerHTML = `
        <div style="margin-bottom: 1rem;">
            <strong style="color:#1d4ed8;">일반 면접 팁</strong>
            ${interviewTips.general.map(tip => `
                <div class="tip-item"><i class="fas fa-check-circle"></i><span>${tip}</span></div>
            `).join('')}
        </div>
        <div style="margin-bottom: 1rem;">
            <strong style="color:#1d4ed8;">기술 면접 팁</strong>
            ${interviewTips.technical.map(tip => `
                <div class="tip-item"><i class="fas fa-check-circle"></i><span>${tip}</span></div>
            `).join('')}
        </div>
        <div>
            <strong style="color:#1d4ed8;">인성 면접 팁</strong>
            ${interviewTips.personality.map(tip => `
                <div class="tip-item"><i class="fas fa-check-circle"></i><span>${tip}</span></div>
            `).join('')}
        </div>
    `;
}

// ===== 접근권한 관리 =====
function checkUserPassword(pw) {
    const users = JSON.parse(localStorage.getItem('approvedUsers') || '[]');
    // 비밀번호 또는 연락처로 인증 가능
    return users.some(u => u.password === pw || u.contact === pw);
}

function submitAccessRequest() {
    const name = document.getElementById('req-name').value.trim();
    const affiliation = document.getElementById('req-affiliation').value.trim();
    const contact = document.getElementById('req-contact').value.trim();
    const reason = document.getElementById('req-reason').value.trim();
    const password = document.getElementById('req-password').value.trim();

    if (!name || !contact || !password) {
        alert('이름, 연락처, 비밀번호는 필수입니다.');
        return;
    }

    const requests = JSON.parse(localStorage.getItem('pendingRequests') || '[]');
    requests.push({ name, affiliation, contact, reason, password, date: new Date().toLocaleDateString('ko') });
    localStorage.setItem('pendingRequests', JSON.stringify(requests));

    document.getElementById('req-success').classList.remove('hidden');
    setTimeout(() => {
        document.getElementById('access-request-modal').classList.add('hidden');
        document.getElementById('req-success').classList.add('hidden');
        // 폼 초기화
        document.getElementById('req-name').value = '';
        document.getElementById('req-affiliation').value = '';
        document.getElementById('req-contact').value = '';
        document.getElementById('req-reason').value = '';
        document.getElementById('req-password').value = '';
    }, 2000);
}

function renderAdminPanel() {
    const pending = JSON.parse(localStorage.getItem('pendingRequests') || '[]');
    const approved = JSON.parse(localStorage.getItem('approvedUsers') || '[]');

    const pendingContainer = document.getElementById('pending-requests');
    if (pending.length === 0) {
        pendingContainer.innerHTML = '<p class="admin-empty">대기 중인 요청이 없습니다.</p>';
    } else {
        pendingContainer.innerHTML = pending.map((req, idx) => `
            <div class="admin-user-card">
                <div class="admin-user-info">
                    <span class="admin-user-name">${req.name}</span>
                    <span class="admin-user-detail">${req.affiliation || '-'} | ${req.contact} | ${req.date}</span>
                    <span class="admin-user-detail">사유: ${req.reason || '-'}</span>
                </div>
                <div class="admin-user-actions">
                    <button class="admin-btn-sm admin-btn-approve" onclick="approveUser(${idx})">승인</button>
                    <button class="admin-btn-sm admin-btn-reject" onclick="rejectUser(${idx})">거절</button>
                </div>
            </div>
        `).join('');
    }

    const approvedContainer = document.getElementById('approved-users');
    if (approved.length === 0) {
        approvedContainer.innerHTML = '<p class="admin-empty">승인된 사용자가 없습니다.</p>';
    } else {
        approvedContainer.innerHTML = approved.map((user, idx) => `
            <div class="admin-user-card">
                <div class="admin-user-info">
                    <span class="admin-user-name">${user.name}</span>
                    <span class="admin-user-detail">${user.affiliation || '-'} | ${user.contact}</span>
                </div>
                <div class="admin-user-actions">
                    <button class="admin-btn-sm admin-btn-reject" onclick="revokeUser(${idx})">삭제</button>
                </div>
            </div>
        `).join('');
    }
}

function approveUser(idx) {
    const pending = JSON.parse(localStorage.getItem('pendingRequests') || '[]');
    const approved = JSON.parse(localStorage.getItem('approvedUsers') || '[]');
    
    const user = pending.splice(idx, 1)[0];
    approved.push(user);
    
    localStorage.setItem('pendingRequests', JSON.stringify(pending));
    localStorage.setItem('approvedUsers', JSON.stringify(approved));
    renderAdminPanel();
}

function rejectUser(idx) {
    const pending = JSON.parse(localStorage.getItem('pendingRequests') || '[]');
    pending.splice(idx, 1);
    localStorage.setItem('pendingRequests', JSON.stringify(pending));
    renderAdminPanel();
}

function revokeUser(idx) {
    if (!confirm('이 사용자의 접근권한을 삭제할까요?')) return;
    const approved = JSON.parse(localStorage.getItem('approvedUsers') || '[]');
    approved.splice(idx, 1);
    localStorage.setItem('approvedUsers', JSON.stringify(approved));
    renderAdminPanel();
}

// ===== 비밀번호 해시 (SHA-256) =====
async function hashPassword(pw) {
    const encoder = new TextEncoder();
    const data = encoder.encode(pw);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

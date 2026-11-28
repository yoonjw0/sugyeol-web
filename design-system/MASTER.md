# 수결 — 디자인 시스템 v0.6

## 01. Product brief
- 목적: 사진 한 장에서 자기 또는 곁에 있는 사람의 손금 이야기를 발견하는 모바일 엔터테인먼트. 전통적 상징 풀이이며 성격·미래 예측의 과학적 유효성은 주장하지 않는다.
- 모바일 우선, 혼자/둘 선택 없음. 첫 손 입력 → 자동 관찰 → 읽기 → 필요하면 손 추가. 채팅, 방 생성, 수동 검수 없음.
- 시각 방향: 현대 한국의 서책·탁본·인장. 한지색 여백, 짙은 먹, 작은 주사색 점. 사실적 AI 생성 이미지·금박·과도한 한자·영문 서브브랜드·카드 격자·대시보드 금지.
- UI UX Pro Max 원문 `skill-content.md`, 공식 README의 Query Contract / MASTER + page overrides / contrast and responsive review 절차 적용. CLI 미실행: 원격 장치 타임아웃, 현 실행환경 외부 네트워크 불가. 로컬 수결 토큰은 직접 결정한 값, 스킬 CLI 출력으로 주장하지 않음.

## 02. Visual tokens (source of truth)
| Semantic | Value | Use |
|---|---|---|
| paper | #F7F3E9 | 전체 배경 |
| surface | #FFFCF5 | 읽기 영역 |
| ink | #202D29 | 주 텍스트·CTA |
| muted | #5B655C | 보조 텍스트 |
| line | #D6D0C2 | 구분선 |
| jade | #365D54 | 선/활성 표시 |
| seal | #A13D30 | 인장/포인트 |
| dark | #202D29 | 관찰 무대 |
| light | #F7F3E9 | 어두운 무대 텍스트 |

Typography: Korean serif (`Noto Serif KR`, AppleMyungjo, NanumMyeongjo, Batang) only title; sans (`Pretendard`, Apple SD Gothic Neo, Noto Sans KR, NanumBarunGothic) for all actions and body. H1 44/1.14, result title 29/1.22, body 15/1.60, micro 12/1.45. No text below 11px. Spacing 4/8/12/16/24/32/48. Radius 12 (small controls), 24 (reading sheet), 999 (round action). Tap targets >=44×44 CSS px. Focus ring 2px seal, offset 3. Text contrast >=4.5:1; decorative border exempt; meaningful nontext controls >=3:1. No disabled controls as dead-end without explanation.

## 03. Information architecture and interactions
- Home: one visual, one primary camera action, album secondary. Optional second hand after first; guest uses same view.
- Capture: inherited camera guide + album fallback, status text, large shutter, no manual axes. Permission denied state actionable.
- Analysis: actual state text with ring, no fake percentage or timing. No progress claim before inference.
- Result: individual short headline + one concise sentence + up to three tags. Picture and reading adjacent; no dashboard metrics, no nested result scroll. One chapter strip only. Tap crease or swipe to switch; chapter buttons keyboard accessible. Raw image/evidence available on request. The abstract seal is constructed from actual paths, never used as detection.
- Second hand: same component, plus camera, album and optional device QR. Explicit consent retained. Comparison is another chapter, no compatibility score.
- Error: one short heading, actionable cause + retry. Do not fabricate missing line.
- Motion: 180–240ms, 4–8px displacement; one entry transition. Respect prefers-reduced-motion. Avoid infinite decoration and flashy effects. No fake countdown. Only actual analysis state may animate.
- Accessibility: semantic landmarks, label controls, native dialogs with titles, keyboard navigation, no reliance on color alone, responsive at 320/375/390/430/768/1024.

## 04. Release gate
1. Read this document and page override. 2. Preview state matrix in component lab (home, loading, error, result, comparison). 3. Verify with screenshots. 4. Run Playwright + axe-core. 5. Verify real inference and peer photo flow independently. 6. Deploy only after passing and inspect HTTPS response and asset revision. Source design fixture is not a real inference result.
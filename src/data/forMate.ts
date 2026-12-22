// For Mate 팀 연구와 개인 구현 내용을 구분해 관리
export const forMate = {
    repository: 'https://github.com/team-formate/for_mate',
    // public 폴더에 파일을 넣은 뒤 경로를 지정
    cover: null as string | null,
    presentation: null as string | null,
    screens: [
        { title: '실종 공고 등록', description: '사진과 실종 정보를 입력하는 화면', path: null as string | null },
        { title: '발견 제보', description: '발견 위치와 사진을 등록하는 화면', path: null as string | null },
        { title: 'AI 매칭 후보', description: '유사도 순위와 후보별 사진을 비교하는 화면', path: null as string | null },
        { title: '매칭 알림', description: '새로운 후보 알림과 매칭 이력을 확인하는 화면', path: null as string | null },
    ],
    questions: [
        { title: '같은 개체를 찾을 수 있을까?', text: '품종이 비슷한 동물 사이에서 개체별 시각 특징을 구분하는 방법을 탐색했습니다.' },
        { title: '실제 보호소 사진에서도 유효할까?', text: '촬영 각도와 배경이 달라지는 조건을 고려해 보호소 사진과 방해 후보를 포함한 평가를 진행했습니다.' },
        { title: '후보를 어떻게 보여줄까?', text: '여러 사진에서 반복 등장하는 후보와 중복 데이터를 고려해 사용자가 확인할 순위를 구성했습니다.' },
    ],
    research: [
        { title: '후보 모델 비교', text: 'MegaDescriptor, PetFace, ARBase, CLIP-ReID 등 후보를 검토했습니다. 데이터 분리와 후보 규모를 점검하며 평가 조건을 보완했습니다.' },
        { title: '특징 추출 구조 선정', text: '팀은 DINOv2 기반 특징 추출과 학습된 투영층을 실험하고, RT-DETR로 동물 영역을 잘라 입력하는 파이프라인을 구성했습니다.' },
        { title: '후처리 및 서비스 연결', text: '사진별 후보를 개체 단위로 모으고 중복을 정리했습니다. 개 후보에는 반복 등장 가점을 적용하고 고양이에는 별도 가점을 적용하지 않았습니다.' },
    ],
    results: [
        { value: '84.1%', title: '개 Recall@1', text: '발표의 실제 매칭 평가에서 정답 개체가 첫 번째 후보에 포함된 비율입니다.' },
        { value: '76.8%', title: '고양이 Recall@1', text: '같은 발표 평가에서 고양이 정답 개체가 첫 번째 후보에 포함된 비율입니다.' },
        { value: '93.2% · 84.3%', title: '개·고양이 Recall@10', text: '각각 상위 10개 후보 안에 정답이 포함된 비율입니다.' },
    ],
    contributions: [
        { title: '서비스 프론트엔드', text: '실종·발견 공고 화면과 필터, 상세 화면을 구현하고 API 응답을 화면에 연결했습니다.', link: 'https://github.com/team-formate/for_mate/commit/44ffac1' },
        { title: '매칭 결과 화면', text: '매칭 요청, 로딩, 후보 비교 및 결과 화면을 구현하고 발견 제보 후보도 연결했습니다.', link: 'https://github.com/team-formate/for_mate/commit/d5bac9d' },
        { title: '발견 제보 매칭·알림', text: '발견 제보 임베딩과 매칭 조회·알림을 연결하고 구조동물 데이터와 함께 다루도록 서버 로직을 수정했습니다.', link: 'https://github.com/team-formate/for_mate/commit/d5bac9d' },
        { title: '후보 순위 후처리', text: '여러 사진의 후보를 개체별로 집계하고 종별 반복 등장 가점과 중복 처리 로직을 개선했습니다.', link: 'https://github.com/team-formate/for_mate/commit/094ce68' },
    ],
}

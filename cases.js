const cases = [
 {id:'infra',highlight:['3개 지역 · 연구원 약 2,000명','3 regions · About 2,000 users'],samsung:true,no:3,
  title:['CTERA 기반 글로벌 파일 공유 서비스','Global file sharing with CTERA'],
  desc:['한국·인도·북미에 지역별 포털과 사업장별 게이트웨이를 설계·구축하고 백업, 복구, 펌웨어 배포까지 담당','I designed and deployed regional portals and site gateways across Korea, India and North America, then managed backups, recovery and firmware releases.'],
  tags:['CTERA API','VMware vSphere','ESXi','SMB'],
  diagram:[['사용자','R&D users','monitor','연구원이 사업장 내 게이트웨이에 SMB로 접속해 공유 파일을 사용하는 구조','Researchers accessed shared files over SMB through a local gateway.'],
   ['게이트웨이','Gateways','server','서울·수원 등 사업장별로 VMware ESXi에 게이트웨이 구축. 사용량이 많은 사업장은 두 대가 동시에 요청을 처리하는 Active/Active 방식으로 이중화','Site gateways ran on VMware ESXi in locations including Seoul and Suwon. At busy sites, two active gateways shared requests to keep files accessible if one failed.'],
   ['지역 포털','Portals','db','한국·인도·북미에 VMware vSphere 기반 포털을 구축하고 각 사업장의 게이트웨이를 해당 지역 포털에 연결','Deployed regional portals on VMware vSphere in Korea, India and North America and connected each site gateway to its regional portal.']],
  facts:[
   ['확장','Expansion','ISO 이미지로 가상 어플라이언스를 배포해 포털과 게이트웨이 증설','Deployed additional portal and gateway virtual appliances from ISO images to expand the service.'],
   ['운영','Operations','백업과 복구를 관리하고 장애 발생 시 해외 공급사 엔지니어와 함께 원인 분석 및 서비스 복구','Managed backups and recovery. Worked with overseas vendor engineers to diagnose incidents and restore access.'],
   ['펌웨어 배포','Firmware','공급사 릴리스 노트를 한국어로 번역해 서비스 책임자의 승인을 받고, 별도 테스트 환경에서 검증한 펌웨어를 운영 포털과 게이트웨이에 배포','Translated release notes into Korean, secured the service owner’s approval and tested firmware in a separate environment before deploying it to production portals and gateways.'],
   ['용량 관리','Capacity','CTERA API로 지역별 사용자 수, 파일 유형, 스토리지 사용량을 집계하고 사용률이 낮은 서버의 자원 할당량 축소','Used the CTERA API to analyze user counts, file types and storage consumption by region. Reduced allocations on underused servers.']]},

 {id:'iq',highlight:['글로벌 IT 해커톤 결선','Global IT hackathon finalist'],no:4,
  title:['IncidentIQ · ServiceNow 티켓 분류 지원','IncidentIQ for ServiceNow'],
  desc:['같은 장애가 서로 다른 항목으로 등록되는 문제를 줄이기 위해 티켓 분류와 Closure Note 작성을 돕는 Microsoft Copilot 에이전트 개발','I built a Microsoft Copilot agent that suggests consistent ticket categories and drafts closure notes for engineers to review.'],
  tags:['Microsoft Copilot','ServiceNow','CSV'],
  facts:[
   ['개발 배경','Problem','동일한 장애를 엔지니어마다 다른 항목으로 등록해, 이미 해결한 사례도 검색에서 누락되는 문제 발생','Engineers sometimes classified the same issue differently. That made previous fixes harder to find. The aim was to guide consistent choices within the existing classification system.'],
   ['분류 기준','Mapping','ServiceNow의 Category에 따라 Sub-category와 Solution의 선택지가 달라지는 구조. Excel 매핑표를 CSV로 변환해 에이전트가 유효한 항목 조합만 제안하도록 설정','Each Category determines which Sub-category and Solution values are valid. I exported the Excel mapping to CSV and instructed the agent to recommend only combinations listed in the file.'],
   ['누락 정보','Missing facts','판단 근거가 부족하면 분류나 조치 내용을 추측하지 않고, 추가로 필요한 정보만 안내','When a ticket lacks details, the agent lists what is missing and waits for the engineer to supply it.'],
   ['담당자 검토','Human review','에이전트의 권한은 분류 제안과 초안 작성으로 제한. 담당자가 ServiceNow 드롭다운에서 항목을 직접 선택하고 Closure Note를 검토한 뒤 붙여 넣어 티켓 종결','The agent cannot update or close tickets. Engineers select the suggested values in ServiceNow and review the closure note before pasting it into the ticket.'],
   ['결선 시연','Finalist','퀄컴 OneIT HaQkathon 2026 결선 진출(출품작 270건 이상). 심사위원 앞에서 IncidentIQ 직접 시연','Presented IncidentIQ to the judges in the finals of Qualcomm’s OneIT HaQkathon 2026, which drew over 270 submissions.']]}
];

const improvements = [
 {icon:'code',title:['HP·Lenovo 장비 보증 기간 일괄 조회','Bulk warranty checks for HP and Lenovo devices'],
  text:['Python과 Selenium으로 여러 장비의 보증 기간을 동시에 조회하는 도구 개발. 동료들이 Python 설치 없이 쓸 수 있도록 Windows 실행 파일로 배포','I built a Python and Selenium tool to check multiple warranties in parallel and packaged it as a Windows executable so teammates could run it without installing Python.']},
 {icon:'mail',title:['장비 교체 안내 자동화','Automated device replacement reminders'],
  text:['Power Automate로 SharePoint와 Teams를 연동해 장비 교체 대상자에게 자동 알림 발송. 팀의 일상 업무에 적용','I connected SharePoint to Teams through Power Automate to send reminders to employees due for a device refresh. The team used it in daily operations.']},
 {icon:'server',samsung:true,title:['VDI·파일 서비스·GPU 서버 통합 모니터링','Centralized monitoring for VDI, file services and GPU servers'],
  text:['가상 데스크톱, CTERA, AI 개발용 NVIDIA H100 GPU 서버의 상태를 한곳에서 확인할 수 있도록 Zabbix 서버 구축','I set up a Zabbix server so the team could monitor virtual desktops, CTERA and NVIDIA H100 GPU servers for AI development in one place.']},
 {icon:'db',title:['ServiceNow CMDB 자산 정보 정비','ServiceNow CMDB reconciliation'],
  text:['IT 부서가 직접 관리하지 않는 장비의 자산 정보 정비 주도. SCCM, Jamf, Active Directory와 ServiceNow의 데이터를 대조해 중복 일련번호 정리 및 관련 구성 항목 연결. 더 이상 쓰지 않는 장비는 규정 준수 보고서에서 제외','I led a cleanup of records for devices outside central IT management. I reconciled SCCM, Jamf and Active Directory data with ServiceNow, linked configuration items, removed duplicate serial numbers and excluded retired assets from compliance reports.']}
];

const troubleshooting = [
 {id:'rdp',title:['PC 교체 후 원격 데스크톱 연결 실패','Remote Desktop failed after a PC replacement'],
  facts:[
   ['증상','Symptom','새 PC에 컴퓨터 이름으로 원격 접속할 때 연결 실패','Remote Desktop failed when connecting to the new PC by computer name.'],
   ['원인','Cause','DNS A 레코드가 교체 전 PC의 IP 주소를 가리키는 상태','The DNS A record still pointed to the previous PC’s IP address.'],
   ['조치 및 결과','Resolution','BlueCat에서 이전 IP 주소가 남은 레코드를 삭제한 뒤 컴퓨터 이름으로 원격 데스크톱 정상 접속 확인','I removed the stale record in BlueCat and verified that Remote Desktop worked using the computer name.']]},
 {id:'win',title:['Windows 블루스크린과 부팅 실패','Windows crashes and boot failures'],
  facts:[
   ['블루스크린','Blue screen','실험 장비용 PCIe 드라이버가 Windows 충돌의 원인임을 확인. 해당 드라이버 제거 후 시스템 복구','I traced a lab PC’s blue screens to the PCIe driver for an instrument and restored the system by removing the driver.'],
   ['부팅 실패','Boot failure','디스크 교체 후 Windows Boot Manager에서 이전 디스크의 부팅 항목 발견. 해당 항목 삭제 후 정상 부팅 확인','After a disk replacement, Windows Boot Manager still referenced the old disk. I deleted the obsolete entries and verified that the PC booted normally.']]},
 {id:'power',title:['Galaxy Book 충전 불량과 외부 모니터의 연관성 조사','Galaxy Book charging issues with external monitors'],
  facts:[
   ['조사','Investigation','충전 문제를 겪은 사용자를 대상으로 노트북에 연결한 모니터와 주변기기 조사','I surveyed affected users to compare the monitors and other peripherals connected to their laptops.'],
   ['확인 결과','Finding','특정 모니터 제품군을 연결한 환경에 충전 문제 신고가 집중되는 경향 확인','Reports clustered around certain monitor families.'],
   ['활용','Outcome','조사 결과를 팀에 공유해 사내 표준 모니터 선정 지원','The team used my findings when selecting standard monitors.']]},
 {id:'sccm',title:['PC 교체 후 Software Center가 보이지 않는 문제','Software Center missing after a PC replacement'],
  facts:[
   ['증상','Symptom','교체한 PC에서 사내 소프트웨어 설치에 필요한 Software Center가 보이지 않는 현상','Software Center was unavailable on the replacement PC.'],
   ['조치 및 결과','Resolution','SCCM 클라이언트 복구 후 Software Center 정상 표시 확인','I repaired the SCCM client and confirmed that Software Center was visible again.']]}
];
const networkExample = {
 id:'switch',title:['사내 웹사이트 접속 불가','Internal website unreachable'],
 facts:[
  ['진단 범위','Diagnosis','사용자 PC와 상위 네트워크 사이의 비관리형 스위치로 장애 범위 축소','The investigation narrowed the issue to an unmanaged switch between the affected PCs and the upstream network.'],
  ['복구 제안','Proposed fix','정상 스위치로 임시 교체한 뒤 같은 PC에서 사내 웹사이트 접속 여부 확인. 문제가 계속되면 케이블과 상위 스위치 포트 점검','Temporarily substitute a known working switch and retry the website on the same PC. If access still fails, check the cable and the upstream switch port.']]
};

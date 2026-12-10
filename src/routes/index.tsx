import { Title } from '@solidjs/meta';

export default function Home() {
  return (
    <main class="py-6">
      <Title>首頁－教室借用系統</Title>
      <div class="card bg-base-100 w-auto shadow-sm ml-30 mr-30">
        <div class="card-body items-start text-left m-2">
          <h2 class="card-title text-3xl mb-2">歡迎來到教室借用系統</h2>
          <div class="content-start">
            <p class="text-base">現在，您可以：</p>
            <ul class="list-disc list-inside space-y-1 text-base-content">
              <li class="text-base">直接點選右上角的<a href="/classrooms/">教室清單</a>一覽學校有哪些教室。</li>
              <li class="text-base">用一般使用者身分登入，並進行預約教室、查詢教室當天借用狀況等作業</li>
              <li class="text-base">用管理員身分登入，並進行管理教室、管理借用者、管理教室借用等作業</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

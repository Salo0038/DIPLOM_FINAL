import React, { useState, useMemo } from 'react';
import './Doctors.scss';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';

const Doctors = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Данные врачей
  const doctorsData = [
    {
      id: 1,
      name: "Александр Петров",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487012.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MDEyIiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.-pSgzhYwzsFI8V4q9H1qBcJdCBQfOyoc2AEM_478lDo&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 52,
      experience: 25,
      specialty: "Терапия",
      filter: "therapy",
      position: "Врач высшей категории",
      description: "Специализируется на диагностике и лечении заболеваний внутренних органов"
    },
    {
      id: 2,
      name: "Елена Смирнова",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487003.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MDAzIiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.Lmv74EW9UF-s7KbeQcHQ_1IepGZErqiZM0CwpcNonQM&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 45,
      experience: 20,
      specialty: "Терапия",
      filter: "therapy",
      position: "Кандидат медицинских наук",
      description: "Эксперт в области профилактической медицины и реабилитации"
    },
    {
      id: 3,
      name: "Михаил Иванов",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487069.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MDY5IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.4h3mJ-47LIoECP4bUfGzFtYdAoKEyh84A54aRD21k2Y&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 48,
      experience: 22,
      specialty: "Терапия",
      filter: "therapy",
      position: "Врач высшей категории",
      description: "Специализируется на лечении хронических заболеваний"
    },
    {
      id: 4,
      name: "Ольга Козлова",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487064.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MDY0IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.CSHv8eTAH5ksjRhREYReXoB-E7H5vuiWw6Mkk80yj0s&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 41,
      experience: 16,
      specialty: "Стоматология",
      filter: "dentistry",
      position: "Врач-стоматолог",
      description: "Специалист по эстетической стоматологии и имплантации"
    },
    {
      id: 5,
      name: "Дмитрий Волков",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487081.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MDgxIiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.Q9Fq1oEeakCH74f4UCrbeQyw-cysw45FmIjc8UfrUFw&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 38,
      experience: 14,
      specialty: "Стоматология",
      filter: "dentistry",
      position: "Стоматолог-хирург",
      description: "Эксперт в области хирургической стоматологии"
    },
    {
      id: 6,
      name: "Анна Морозова",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487074.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MDc0IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.G-PLqNvhIl1d3-Ls7E2oCZn0_DSXvkNoDPdN6Dd9kRI&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 35,
      experience: 12,
      specialty: "Стоматология",
      filter: "dentistry",
      position: "Детский стоматолог",
      description: "Специалист по лечению детей всех возрастов"
    },
    {
      id: 7,
      name: "Сергей Николаев",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487118.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MTE4IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.zozRTS43Y7OxWqRv_fKvUecJBj-oJmdlRCoEng3GZIg&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 55,
      experience: 30,
      specialty: "Кардиология",
      filter: "cardiology",
      position: "Врач высшей категории",
      description: "Специалист по лечению сердечно-сосудистых заболеваний"
    },
    {
      id: 8,
      name: "Наталья Павлова",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487120.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MTIwIiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.gSi8gNnbqhCjVby6-uM9SasELO7DDaq4xAoYKQJipJg&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 43,
      experience: 18,
      specialty: "Кардиология",
      filter: "cardiology",
      position: "Кардиолог-диагност",
      description: "Эксперт в области функциональной диагностики сердца"
    },
    {
      id: 9,
      name: "Игорь Соколов",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487125.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MTI1IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.QTTiXkiuNq2EgEixJ1JTAN-wRPiY_2iH9XwgY750_0Y&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 49,
      experience: 24,
      specialty: "Неврология",
      filter: "neurology",
      position: "Врач-невролог",
      description: "Специалист по лечению заболеваний нервной системы"
    },
    {
      id: 10,
      name: "Мария Лебедева",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487137.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MTM3IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.xEYuXCIa8TvQsY6m2zbElXkS7oSLOh8XXwbyy00b1tU&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 40,
      experience: 15,
      specialty: "Неврология",
      filter: "neurology",
      position: "Невролог-реабилитолог",
      description: "Специализируется на восстановлении после инсультов"
    },
    {
      id: 11,
      name: "Екатерина Новикова",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487146.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MTQ2IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.6P4m6aHrgeYUPWDmFQd_pMJl_KCZIY0tfyV3kNES1v4&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 37,
      experience: 13,
      specialty: "Педиатрия",
      filter: "pediatrics",
      position: "Врач-педиатр",
      description: "Забота о здоровье детей от 0 до 18 лет"
    },
    {
      id: 12,
      name: "Андрей Васильев",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487142.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MTQyIiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.uzyrCopR7FefbckikzFwQwGMHiiZhYSRcmX1-R_piXg&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 44,
      experience: 19,
      specialty: "Педиатрия",
      filter: "pediatrics",
      position: "Заведующий отделением",
      description: "Опытный педиатр с многолетней практикой"
    },
    {
      id: 13,
      name: "Татьяна Романова",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487157.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MTU3IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.lu3okERsCHqxRJQj0pktUMo99tcKCVopaBdgM7IMOGI&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 46,
      experience: 21,
      specialty: "Гинекология",
      filter: "gynecology",
      position: "Врач-гинеколог",
      description: "Специалист по женскому здоровью"
    },
    {
      id: 14,
      name: "Юлия Федорова",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487184.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MTg0IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.MWCzFp5TTpwijuv_MGFialtpvSB-ypPfxWsOXX_gU_k&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 39,
      experience: 14,
      specialty: "Гинекология",
      filter: "gynecology",
      position: "Гинеколог-эндокринолог",
      description: "Эксперт в области репродуктивного здоровья"
    },
    {
      id: 15,
      name: "Виктор Орлов",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487191.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MTkxIiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.1fgUHwVZGzwdXQankjqnbEjX928seB2br3gV8dK5xCk&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 51,
      experience: 26,
      specialty: "Хирургия",
      filter: "surgery",
      position: "Врач-хирург",
      description: "Специалист по общей и лапароскопической хирургии"
    },
    {
      id: 16,
      name: "Павел Жуков",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/6d673fa0-496c-47e1-a915-ea73a4058c83/1775487669.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3NjY5IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.1KRp9Xa4Az3sbs2DIY2IhmAbriyokabnsVTkXNgQk5I&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 42,
      experience: 17,
      specialty: "Хирургия",
      filter: "surgery",
      position: "Хирург-травматолог",
      description: "Лечение травм и заболеваний опорно-двигательного аппарата"
    },
    {
      id: 17,
      name: "Светлана Крылова",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/5a51d6ce-d241-4107-a94d-1ee5270637cd/1775487196.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3MTk2IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.dk_b032ESWRvzVBdZPWD63JHgwLe2OLDyYGrW4qyw5s&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 36,
      experience: 11,
      specialty: "Офтальмология",
      filter: "ophthalmology",
      position: "Врач-офтальмолог",
      description: "Диагностика и лечение заболеваний глаз"
    },
    {
      id: 18,
      name: "Роман Белов",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/6d673fa0-496c-47e1-a915-ea73a4058c83/1775487659.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3NjU5IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.niTuHURHUAbsP2y_-ZlVkkiK-IuO-rd_DxgDqUERK2Q&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 47,
      experience: 23,
      specialty: "Офтальмология",
      filter: "ophthalmology",
      position: "Офтальмохирург",
      description: "Хирургическое лечение заболеваний глаз"
    },
    {
      id: 19,
      name: "Алина Григорьева",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/6d673fa0-496c-47e1-a915-ea73a4058c83/1775487654.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3NjU0IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.2UlppcJV42qDsCXCEpmdas3sYoPWAVGmikOSf06UxxY&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 34,
      experience: 10,
      specialty: "Дерматология",
      filter: "dermatology",
      position: "Врач-дерматолог",
      description: "Лечение заболеваний кожи, волос и ногтей"
    },
    {
      id: 20,
      name: "Кирилл Максимов",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/6d673fa0-496c-47e1-a915-ea73a4058c83/1775487649.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3NjQ5IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.fbqpd-ipOMXbwOwXxW_DMdzo_lm9_HDP1_Sx74qFMRc&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 50,
      experience: 25,
      specialty: "Ортопедия",
      filter: "orthopedics",
      position: "Врач-ортопед",
      description: "Лечение заболеваний опорно-двигательного аппарата"
    },
    {
      id: 21,
      name: "Валентина Титова",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/6d673fa0-496c-47e1-a915-ea73a4058c83/1775487664.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3NjY0IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.-xihaPuoBnnVdTzYAOG6SNZs5XkEiByYJHc_JnCD76Q&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 53,
      experience: 28,
      specialty: "Психиатрия",
      filter: "psychiatry",
      position: "Врач-психиатр",
      description: "Конфиденциальная помощь при психических расстройствах"
    },
    {
      id: 22,
      name: "Артем Зайцев",
      photo: "https://cdn.qwenlm.ai/output/55ec311d-b51a-4c44-a1a4-0e298a534518/image_gen/6d673fa0-496c-47e1-a915-ea73a4058c83/1775487659.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiNTVlYzMxMWQtYjUxYS00YzQ0LWExYTQtMGUyOThhNTM0NTE4IiwicmVzb3VyY2VfaWQiOiIxNzc1NDg3NjU5IiwicmVzb3VyY2VfY2hhdF9pZCI6ImQ0YjZjOWI5LTAyODItNGM0OC05Y2YxLWMzZjU2YWU4Y2FjOSJ9.niTuHURHUAbsP2y_-ZlVkkiK-IuO-rd_DxgDqUERK2Q&x-oss-process=image/resize,m_mfit,w_450,h_450",
      age: 41,
      experience: 16,
      specialty: "Психиатрия",
      filter: "psychiatry",
      position: "Нарколог",
      description: "Лечение зависимостей и реабилитация"
    }
  ];

  // Фильтры для кнопок
  const filters = [
    { id: 'all', label: 'Все врачи', icon: '👨‍⚕️' },
    { id: 'therapy', label: 'Терапия', icon: '🩺' },
    { id: 'dentistry', label: 'Стоматология', icon: '🦷' },
    { id: 'cardiology', label: 'Кардиология', icon: '❤️' },
    { id: 'neurology', label: 'Неврология', icon: '🧠' },
    { id: 'pediatrics', label: 'Педиатрия', icon: '👶' },
    { id: 'gynecology', label: 'Гинекология', icon: '🌸' },
    { id: 'surgery', label: 'Хирургия', icon: '🔪' },
    { id: 'ophthalmology', label: 'Офтальмология', icon: '👁️' },
    { id: 'dermatology', label: 'Дерматология', icon: '🧴' },
    { id: 'orthopedics', label: 'Ортопедия', icon: '🦴' },
    { id: 'psychiatry', label: 'Психиатрия', icon: '🏥' },
  ];

  // Фильтрация врачей
  const filteredDoctors = useMemo(() => {
    return doctorsData.filter((doctor) => {
      const matchesFilter = activeFilter === 'all' || doctor.filter === activeFilter;
      const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           doctor.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const clearFilters = () => {
    setActiveFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="doctors-page">
      <Header />
      
      {/* Hero Section */}
      <section className="doctors-hero">
        <div className="container">
          <h1 className="doctors-hero__title">Наши врачи</h1>
          <p className="doctors-hero__subtitle">
            Команда высококвалифицированных специалистов с многолетним опытом
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="doctors-search-filter">
        <div className="container">
          <div className="search-filter-wrapper">
            {/* Поиск */}
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Поиск врача по имени или специальности..."
                value={searchQuery}
                onChange={handleSearchChange}
              />
              {searchQuery && (
                <button className="clear-search" onClick={clearFilters}>
                  ✕
                </button>
              )}
            </div>

            {/* Фильтры */}
            <div className="filter-buttons">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  className={`filter-btn ${activeFilter === filter.id ? 'filter-btn--active' : ''}`}
                  onClick={() => handleFilterChange(filter.id)}
                >
                  <span className="filter-icon">{filter.icon}</span>
                  <span className="filter-label">{filter.label}</span>
                </button>
              ))}
            </div>

            {/* Результаты */}
            <div className="search-results-info">
              <span className="results-count">{filteredDoctors.length}</span>
              <span className="results-text">
                {activeFilter !== 'all' || searchQuery ? 'врачей найдено' : 'врачей в клинике'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="doctors-grid-section">
        <div className="container">
          {filteredDoctors.length > 0 ? (
            <div className="doctors-grid">
              {filteredDoctors.map((doctor) => (
                <div key={doctor.id} className="doctor-card">
                  <div className="doctor-card__photo-wrapper">
                    <img 
                      src={doctor.photo} 
                      alt={doctor.name}
                      className="doctor-card__photo"
                    />
                    <div className="doctor-card__badge">{doctor.specialty}</div>
                  </div>
                  
                  <div className="doctor-card__content">
                    <h3 className="doctor-card__name">{doctor.name}</h3>
                    <p className="doctor-card__position">{doctor.position}</p>
                    <p className="doctor-card__description">{doctor.description}</p>
                    
                    <div className="doctor-card__stats">
                      <div className="stat-item">
                        <span className="stat-icon">🎂</span>
                        <span className="stat-value">{doctor.age} лет</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-icon">⭐</span>
                        <span className="stat-value">{doctor.experience} лет опыта</span>
                      </div>
                    </div>
                    
                    <button className="doctor-card__btn">
                      Записаться на приём
                      <span className="arrow">→</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span className="no-results-icon">😕</span>
              <h3>Врачи не найдены</h3>
              <p>Попробуйте изменить поисковый запрос или выбрать другой фильтр</p>
              <button className="btn btn--reset" onClick={clearFilters}>
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="doctors-stats">
        <div className="container">
          <h2 className="section-title section-title--center">Наши достижения</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">Врачей специалистов</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">15+</div>
              <div className="stat-label">Средний стаж работы</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">98%</div>
              <div className="stat-label">Довольных пациентов</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">12</div>
              <div className="stat-label">Медицинских направлений</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Doctors;
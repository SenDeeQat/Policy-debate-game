document.addEventListener('DOMContentLoaded', function() {
    const hostBtn = document.getElementById('hostBtn');
    const playerBtn = document.getElementById('playerBtn');
    const playerOptions = document.getElementById('playerOptions');
    const playerCountDiv = document.getElementById('playerCountDiv');
    const roundSelection = document.getElementById('roundSelection');
    const questionSection = document.getElementById('questionButtons');

    const playerCountDisplay = document.getElementById('playerCountDisplay');
    let playerCount = 2;
    const minPlayers = 2;
    const maxPlayers = 10;

    const roles = [
        {name:'Либерал', desc:'Ценит свободу и права людей.', hints:['За свободу выбора','Поддерживай равные права','Слушай мнение каждого']},
        {name:'Демократ', desc:'Верит в честные выборы и справедливость.', hints:['Говори о выборах','Подчеркивай честность','Ссылайся на законы']},
        {name:'Монархист', desc:'Считает, что нужен сильный лидер.', hints:['Говори о порядке','Ссылайся на традиции','Поддерживай власть лидера']},
        {name:'Социалист', desc:'За равенство и помощь нуждающимся.', hints:['Говори о равенстве','Помогай бедным','Поддерживай социальные программы']},
        {name:'Консерватор', desc:'Ценит традиции и осторожные изменения.', hints:['Ссылайся на опыт прошлого','Будь осторожен с реформами','Поддерживай стабильность']},
        {name:'Анархист', desc:'Не любит правила и власть.', hints:['Говори о свободе','Не признавай бюрократию','Акцентируй самостоятельность']},
        {name:'Популист', desc:'Говорит то, что хочет услышать народ.', hints:['Призывай к поддержке народа','Используй простые слова','Говори эмоционально']},
        {name:'Федералист', desc:'Верит, что регионы должны иметь власть.', hints:['Поддерживай регионы','Ссылайся на местные законы','Говори про распределение власти']},
        {name:'Либертарианец', desc:'За минимум государства и максимум свободы.', hints:['Говори про свободу действий','Против лишних законов','Поддерживай личную инициативу']},
        {name:'Коммунист', desc:'Все должны быть равны, делить всё вместе.', hints:['Говори о равенстве','Поддерживай совместное имущество','Защищай бедных']},
        {name:'Националист', desc:'Ставит страну и народ на первое место.', hints:['Говори про патриотизм','Поддерживай культуру','Акцентируй интересы страны']},
        {name:'Эко-активист', desc:'Защитник природы.', hints:['Говори о защите природы','Поддерживай экологию','Призывай к чистоте и экономии ресурсов']},
        {name:'Технократ', desc:'Верит в решения на основе науки и экспертов.', hints:['Говори о фактах','Ссылайся на экспертов','Используй цифры и данные']},
        {name:'Социальный либерал', desc:'Свобода плюс помощь тем, кто нуждается.', hints:['За свободу и равенство','Поддерживай социальные программы','Слушай каждого']},
        {name:'Поп-культура лидер', desc:'Использует популярные идеи для влияния.', hints:['Ссылайся на тренды','Используй известные примеры','Говори просто и ярко']},
        {name:'Религиозный лидер', desc:'Опирается на веру и мораль.', hints:['Ссылайся на мораль','Говори о традициях','Поддерживай духовные ценности']},
        {name:'Модернист', desc:'Любит новые идеи и технологии.', hints:['Говори о новшествах','Поддерживай технологии','Будь открыт к изменениям']},
        {name:'Популист-консерватор', desc:'Говорит народу простые вещи и ценит традиции.', hints:['Используй простые слова','Поддерживай традиции','Призывай к единству']},
        {name:'Социальный реформатор', desc:'За улучшение жизни через законы и программы.', hints:['Говори про законы','Поддерживай реформы','Помогай людям']},
        {name:'Нейтральный дипломат', desc:'Ставит на переговоры и компромиссы.', hints:['Говори про компромиссы','Слушай обе стороны','Поддерживай мир']},
        {name:'Анти-коррупционер', desc:'Борется с нечестностью во власти.', hints:['Говори про честность','Против взяток','Поддерживай прозрачность']},
        {name:'Экономист', desc:'Верит в правильное управление деньгами.', hints:['Говори про деньги и налоги','Поддерживай бюджет','Ссылайся на цифры']},
        {name:'Глобалист', desc:'Считает важным сотрудничество стран.', hints:['Говори о международных связях','Поддерживай сотрудничество','Ссылайся на опыт других стран']},
        {name:'Патриот', desc:'Любит свою страну и её успехи.', hints:['Говори про достижения страны','Поддерживай народ','Акцентируй гордость за страну']},
        {name:'Миротворец', desc:'Стремится к миру и согласию.', hints:['Говори про мир','Поддерживай диалог','Избегай конфликтов']}
    ];

    let role = '';

    // Функция для поддержки click + touch
    function addTouchClickListener(el, callback) {
        el.addEventListener('click', callback);
        el.addEventListener('touchstart', e => { e.preventDefault(); callback(); });
    }

    // Счетчик участников
    addTouchClickListener(document.getElementById('increaseCount'), ()=>{
        if(playerCount < maxPlayers) { playerCount++; playerCountDisplay.textContent = playerCount; }
    });
    addTouchClickListener(document.getElementById('decreaseCount'), ()=>{
        if(playerCount > minPlayers) { playerCount--; playerCountDisplay.textContent = playerCount; }
    });

    // Контейнеры для тем и таймеров
    const topicsContainer = document.createElement('div');
    topicsContainer.id = 'topicsContainer';
    topicsContainer.classList.add('hidden');
    topicsContainer.innerHTML = '<h2>Темы</h2><div id="topicsButtons"></div>';
    questionSection.appendChild(topicsContainer);

    const timersContainer = document.createElement('div');
    timersContainer.id = 'timersContainer';
    timersContainer.classList.add('hidden');
    timersContainer.innerHTML = '<h2>Участники</h2><div id="playerTimers"></div>';
    questionSection.appendChild(timersContainer);

    // Кнопка "Назад"
    const backBtn = document.createElement('button');
    backBtn.id = 'backBtn';
    backBtn.textContent = 'Назад';
    backBtn.classList.add('hidden');
    document.body.appendChild(backBtn);
    addTouchClickListener(backBtn, resetSelection);

    // Выбор ведущего
    addTouchClickListener(hostBtn, ()=> {
        role = 'host';
        hostBtn.classList.add('hidden');
        playerBtn.classList.add('hidden');
        backBtn.classList.remove('hidden');
        playerCountDiv.classList.remove('hidden');
        roundSelection.classList.remove('hidden');
        topicsContainer.classList.remove('hidden');
        timersContainer.classList.remove('hidden');
    });

    // Выбор участника
    addTouchClickListener(playerBtn, ()=> {
        role = 'player';
        hostBtn.classList.add('hidden');
        playerBtn.classList.add('hidden');
        backBtn.classList.remove('hidden');
        playerCountDiv.classList.add('hidden');
        roundSelection.classList.add('hidden');
        topicsContainer.classList.add('hidden');
        timersContainer.classList.add('hidden');
        playerOptions.innerHTML = '';

        const randomBtn = document.createElement('button');
        randomBtn.textContent = 'Случайная роль';
        randomBtn.classList.add('centerBtn');
        addTouchClickListener(randomBtn, ()=>{
            const randomRole = roles[Math.floor(Math.random()*roles.length)];
            showRoleModal(randomRole);
        });
        playerOptions.appendChild(randomBtn);

        const cardContainer = document.createElement('div');
        cardContainer.classList.add('roleContainer');
        roles.forEach(r=>{
            const card = document.createElement('div');
            card.classList.add('roleCard');
            card.innerHTML = `<strong>${r.name}</strong><br>${r.desc}`;
            addTouchClickListener(card, ()=> showRoleModal(r));
            cardContainer.appendChild(card);
        });
        playerOptions.appendChild(cardContainer);
    });

    function resetSelection() {
        role = '';
        hostBtn.classList.remove('hidden');
        playerBtn.classList.remove('hidden');
        backBtn.classList.add('hidden');
        playerCountDiv.classList.add('hidden');
        roundSelection.classList.add('hidden');
        topicsContainer.classList.add('hidden');
        timersContainer.classList.add('hidden');
        playerOptions.innerHTML = '';
    }

    function showRoleModal(selectedRole){
        const modal = document.getElementById('modal');
        const modalContent = document.getElementById('modalContent');
        modalContent.innerHTML = `
            <h2>${selectedRole.name}</h2>
            <p><strong>Описание роли:</strong> ${selectedRole.desc}</p>
            <p><strong>Подсказки для дебатов:</strong></p>
            <ul>${selectedRole.hints.map(h=>`<li>${h}</li>`).join('')}</ul>
            <button onclick="closeModal()">Закрыть</button>
        `;
        modal.style.display = 'flex';
    }

    document.getElementById('modal').addEventListener('click', e=>{
        if(e.target===e.currentTarget){ closeModal(); }
    });

    window.closeModal = function(){ document.getElementById('modal').style.display='none'; };

    // Кнопки раундов
    const roundButtons = document.querySelectorAll('.roundBtn');
    roundButtons.forEach((btn,i)=>{
        addTouchClickListener(btn, ()=>{
            roundButtons.forEach(b=>b.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById('topicsButtons').innerHTML = '';
            document.getElementById('playerTimers').innerHTML = '';

            if(i===0){
                for(let j=1;j<=playerCount;j++){
                    const timerBtn = document.createElement('button');
                    timerBtn.textContent = `Игрок ${j}: 1:30`;
                    document.getElementById('playerTimers').appendChild(timerBtn);
                }
            } else if(i===1 || i===2){
                const topics = Object.keys(questionBank);
                topics.forEach(topic=>{
                    const topicBtn = document.createElement('button');
                    topicBtn.textContent = topic;
                    document.getElementById('topicsButtons').appendChild(topicBtn);
                });
                for(let j=1;j<=playerCount;j++){
                    const timerBtn = document.createElement('button');
                    timerBtn.textContent = `Игрок ${j}: 1:00`;
                    document.getElementById('playerTimers').appendChild(timerBtn);
                }
            } else if(i===3){
                const shuffled = [...hardQuestions].sort(()=> Math.random()-0.5);
                for(let k=0;k<3;k++){
                    const qBtn = document.createElement('button');
                    qBtn.textContent = shuffled[k].main;
                    addTouchClickListener(qBtn, ()=> showHardQuestionModal(shuffled[k]));
                    document.getElementById('topicsButtons').appendChild(qBtn);
                }
                for(let j=1;j<=playerCount;j++){
                    const timerBtn = document.createElement('button');
                    timerBtn.textContent = `Игрок ${j}: 1:30`;
                    document.getElementById('playerTimers').appendChild(timerBtn);
                }
            }
        });
    });

    function showHardQuestionModal(question){
        const modal = document.getElementById('modal');
        const modalContent = document.getElementById('modalContent');
        modalContent.innerHTML = `
            <h2>${question.main}</h2>
            <ul>${question.sub.map(s=>`<li>${s}</li>`).join('')}</ul>
            <button onclick="closeModal()">Закрыть</button>
        `;
        modal.style.display = 'flex';
    }
});

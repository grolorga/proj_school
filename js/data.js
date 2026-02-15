// Исходные данные (дефолтные) – полный курс по Python с веб-уклоном
const defaultData = {
    levels: [
        { id: 'l1', title: 'Основы языка', description: 'Переменные, строки, вложенные конструкции', order: 1 },
        { id: 'l2', title: 'Управляющие конструкции', description: 'Условные операторы, циклы', order: 2 },
        { id: 'l3', title: 'Функции и модули', description: 'Создание функций, работа с модулями random, time', order: 3 },
        { id: 'l4', title: 'Модуль Turtle. Математика для разработчика', description: 'Графика turtle, линейные алгоритмы, циклы, проекты', order: 4 },
        { id: 'l5', title: 'Объектно-ориентированное программирование', description: 'Классы, объекты, наследование, события', order: 5 },
        { id: 'l6', title: 'Основы разработки игр на PyGame', description: 'Создание игр: Fast Clicker, Арканоид', order: 6 },
        { id: 'l7', title: 'Серия хакатонов и выпускной', description: 'Воркшопы, хакатоны, итоговый проект', order: 7 }
    ],

    lessons: [
        // Модуль 1: Основы языка (уроки 1-4)
        { id: 'les1', levelId: 'l1', title: 'Введение в язык Python', theory: 'Python — интерпретируемый язык с динамической типизацией. Он прост в изучении и широко применяется в веб-разработке (Django, Flask), анализе данных и машинном обучении. В этом уроке мы установим Python и напишем первую программу "Hello, World!".', videoUrl: '', order: 1 },
        { id: 'les2', levelId: 'l1', title: 'Переменные', theory: 'Переменные — это именованные области памяти для хранения данных. В Python тип переменной определяется автоматически. Основные типы: int (целые), float (вещественные), str (строки), bool (логические). Пример: <code>age = 25</code>, <code>name = "Анна"</code>.', videoUrl: '', order: 2 },
        { id: 'les3', levelId: 'l1', title: 'Строки', theory: 'Строки в Python — это последовательности символов. Их можно задавать одинарными или двойными кавычками. Основные операции: конкатенация (+), повторение (*), индексация (s[0]), срезы (s[1:3]). Методы: .upper(), .lower(), .split().', videoUrl: '', order: 3 },
        { id: 'les4', levelId: 'l1', title: 'Вложенные конструкции', theory: 'В Python можно вкладывать любые конструкции друг в друга: условия внутри циклов, циклы внутри условий и т.д. Это позволяет реализовывать сложную логику. Пример: <pre><code>for i in range(5):\n    if i % 2 == 0:\n        print(i, "чётное")\n    else:\n        print(i, "нечётное")</code></pre>', videoUrl: '', order: 4 },

        // Модуль 2: Управляющие конструкции (уроки 5-9)
        { id: 'les5', levelId: 'l2', title: 'Условный оператор', theory: 'if, elif, else позволяют выполнять код в зависимости от условия. Синтаксис:\n<pre><code>if условие:\n    # блок\nelif другое_условие:\n    # блок\nelse:\n    # блок</code></pre>', videoUrl: '', order: 1 },
        { id: 'les6', levelId: 'l2', title: 'Вложенный условный оператор', theory: 'Условные операторы могут быть вложены друг в друга. Важно следить за отступами. Пример:\n<pre><code>if x > 0:\n    if x > 10:\n        print("больше 10")\n    else:\n        print("от 1 до 10")\nelse:\n    print("не положительное")</code></pre>', videoUrl: '', order: 2 },
        { id: 'les7', levelId: 'l2', title: 'Циклы', theory: 'Цикл for используется для перебора последовательностей (списков, строк, range). Цикл while выполняется, пока истинно условие.\n<pre><code>for i in range(5):\n    print(i)\n\nwhile x < 10:\n    x += 1</code></pre>', videoUrl: '', order: 3 },
        { id: 'les8', levelId: 'l2', title: 'Циклы. Продолжение', theory: 'Операторы break (выход из цикла) и continue (переход к следующей итерации). Цикл может иметь блок else, который выполняется, если не было break.', videoUrl: '', order: 4 },
        { id: 'les9', levelId: 'l2', title: 'Вложенные управляющие конструкции', theory: 'Комбинирование циклов и условий: например, поиск простых чисел или обход двумерного списка. Важно правильно организовывать вложенность.', videoUrl: '', order: 5 },

        // Модуль 3: Функции и модули (уроки 10-13)
        { id: 'les10', levelId: 'l3', title: 'Функции', theory: 'Функции определяются через def. Они могут принимать аргументы и возвращать значение. Пример:\n<pre><code>def add(a, b):\n    return a + b</code></pre>', videoUrl: '', order: 1 },
        { id: 'les11', levelId: 'l3', title: 'Функции. Продолжение', theory: 'Аргументы по умолчанию, именованные аргументы, *args, **kwargs. Области видимости переменных (local, global).', videoUrl: '', order: 2 },
        { id: 'les12', levelId: 'l3', title: 'Модули random и time', theory: 'Модуль random: randint, choice, shuffle. Модуль time: time(), sleep(). Пример: генерация случайного числа.\n<pre><code>import random\nprint(random.randint(1,10))</code></pre>', videoUrl: '', order: 3 },
        { id: 'les13', levelId: 'l3', title: 'Создание модулей', theory: 'Любой .py файл можно импортировать как модуль. Можно создавать пакеты (папки с __init__.py). Это позволяет структурировать код.', videoUrl: '', order: 4 },

        // Модуль 4: Turtle (уроки 14-17)
        { id: 'les14', levelId: 'l4', title: 'Turtle. Линейные алгоритмы', theory: 'Модуль turtle позволяет рисовать, управляя черепашкой. Команды: forward, backward, left, right, penup, pendown. Пример квадрата:\n<pre><code>import turtle\nt = turtle.Turtle()\nfor _ in range(4):\n    t.forward(100)\n    t.left(90)</code></pre>', videoUrl: '', order: 1 },
        { id: 'les15', levelId: 'l4', title: 'Turtle. Циклы', theory: 'С помощью циклов можно рисовать сложные узоры, например, спирали или многоугольники. Используйте переменные для изменения длины.', videoUrl: '', order: 2 },
        { id: 'les16', levelId: 'l4', title: 'Turtle. Условный оператор', theory: 'Условия позволяют менять поведение черепашки в зависимости от координат или цвета. Например, менять цвет при пересечении границы.', videoUrl: '', order: 3 },
        { id: 'les17', levelId: 'l4', title: 'Проект "Городская среда"', theory: 'Итоговый проект: нарисовать улицу с домами, деревьями, солнцем, используя всё изученное. Работа в команде или индивидуально.', videoUrl: '', order: 4 },

        // Модуль 5: ООП (уроки 18-23)
        { id: 'les18', levelId: 'l5', title: 'ООП. Объекты и методы', theory: 'Классы определяют новые типы данных. Объект — экземпляр класса. Методы — функции внутри класса. Пример:\n<pre><code>class Dog:\n    def bark(self):\n        print("Гав!")</code></pre>', videoUrl: '', order: 1 },
        { id: 'les19', levelId: 'l5', title: 'ООП. События', theory: 'В графических приложениях события — это действия пользователя (клик, нажатие клавиши). В turtle можно обрабатывать события с помощью screen.onclick и т.д.', videoUrl: '', order: 2 },
        { id: 'les20', levelId: 'l5', title: 'ООП. Проект Simple Paint', theory: 'Создание простого графического редактора на turtle с использованием классов для инструментов (кисть, ластик).', videoUrl: '', order: 3 },
        { id: 'les21', levelId: 'l5', title: 'ООП. Классы', theory: 'Подробно о конструкторе __init__, атрибутах экземпляра и класса. Инкапсуляция (на уровне соглашений).', videoUrl: '', order: 4 },
        { id: 'les22', levelId: 'l5', title: 'ООП. Наследование', theory: 'Создание дочерних классов, расширяющих функциональность родительских. Переопределение методов.', videoUrl: '', order: 5 },
        { id: 'les23', levelId: 'l5', title: 'ООП. Наследование. Продолжение', theory: 'Множественное наследование, MRO, абстрактные классы (ABC).', videoUrl: '', order: 6 },

        // Модуль 6: PyGame (уроки 24-31)
        { id: 'les24', levelId: 'l6', title: 'Основы создания игр на Pygame', theory: 'Установка pygame, инициализация, главный цикл, обработка событий, рисование фигур. Пример окна:\n<pre><code>import pygame\npygame.init()\nscreen = pygame.display.set_mode((800,600))</code></pre>', videoUrl: '', order: 1 },
        { id: 'les25', levelId: 'l6', title: 'Списки', theory: 'Повторение списков, но в контексте игр: хранение множества спрайтов, пуль, врагов. Генераторы списков.', videoUrl: '', order: 2 },
        { id: 'les26', levelId: 'l6', title: 'Игра Fast Clicker. Ч. 1', theory: 'Создание основы: окно, кнопки, таймер. Цель — успеть кликнуть на появляющиеся объекты.', videoUrl: '', order: 3 },
        { id: 'les27', levelId: 'l6', title: 'Игра Fast Clicker. Ч. 2', theory: 'Добавление счёта, уровней сложности, звуков.', videoUrl: '', order: 4 },
        { id: 'les28', levelId: 'l6', title: 'Игра Fast Clicker. Ч. 3', theory: 'Финализация, добавление меню, рекордов.', videoUrl: '', order: 5 },
        { id: 'les29', levelId: 'l6', title: 'Игра "Арканоид". Ч. 1', theory: 'Создание платформы, мяча, кирпичей. Физика отскока.', videoUrl: '', order: 6 },
        { id: 'les30', levelId: 'l6', title: 'Игра "Арканоид". Ч. 2', theory: 'Добавление уровней, усилений, подсчёта очков.', videoUrl: '', order: 7 },
        { id: 'les31', levelId: 'l6', title: 'Игра "Арканоид". Ч. 3', theory: 'Полировка, меню, сохранение рекордов.', videoUrl: '', order: 8 },

        // Модуль 7: Хакатоны и выпускной (уроки 32-36)
        { id: 'les32', levelId: 'l7', title: 'Воркшоп: навыки разработчика', theory: 'Работа с Git, командная разработка, code review. Подготовка к хакатону.', videoUrl: '', order: 1 },
        { id: 'les33', levelId: 'l7', title: 'Хакатон. TestIT', theory: 'Создание проекта по тестированию: написание юнит-тестов для已有的 кода.', videoUrl: '', order: 2 },
        { id: 'les34', levelId: 'l7', title: 'Хакатон. Simple Paint', theory: 'Командная разработка графического редактора с использованием ООП.', videoUrl: '', order: 3 },
        { id: 'les35', levelId: 'l7', title: 'Хакатон Grow Up', theory: 'Игра-кликер с прокачкой персонажа. Использование pygame или tkinter.', videoUrl: '', order: 4 },
        { id: 'les36', levelId: 'l7', title: 'Выпускной. Python хакатон', theory: 'Итоговый хакатон: свободная тема, защита проектов перед комиссией.', videoUrl: '', order: 5 }
    ],

    tasks: [
        // Для каждого урока создадим по 2-3 задания (тесты и код)
        // Модуль 1, урок 1 (Введение)
        { id: 't1', lessonId: 'les1', type: 'quiz', question: 'Какой функцией вывести текст в консоль?', options: ['input()', 'print()', 'output()'], correct: 'print()', order: 1 },
        { id: 't2', lessonId: 'les1', type: 'code', description: 'Напиши программу, которая выводит "Привет, Python!"', expectedOutput: 'Привет, Python!', order: 2 },

        // Урок 2 (Переменные)
        { id: 't3', lessonId: 'les2', type: 'quiz', question: 'Какой тип у переменной x = 3.14?', options: ['int', 'float', 'str'], correct: 'float', order: 1 },
        { id: 't4', lessonId: 'les2', type: 'code', description: 'Создай переменную name со значением "Анна" и выведи её.', expectedOutput: 'Анна', order: 2 },

        // Урок 3 (Строки)
        { id: 't5', lessonId: 'les3', type: 'quiz', question: 'Какой метод приводит строку к верхнему регистру?', options: ['.upper()', '.lower()', '.capitalize()'], correct: '.upper()', order: 1 },
        { id: 't6', lessonId: 'les3', type: 'code', description: 'Напиши программу, которая объединяет строки "Hello" и "World" с пробелом.', expectedOutput: 'Hello World', order: 2 },

        // Урок 4 (Вложенные конструкции)
        { id: 't7', lessonId: 'les4', type: 'quiz', question: 'Что выведет код?\nfor i in range(3):\n    if i==1:\n        print("раз")\n    else:\n        print("два")', options: ['раз два два', 'два раз два', 'два два раз'], correct: 'два раз два', order: 1 },
        { id: 't8', lessonId: 'les4', type: 'code', description: 'Напиши цикл от 1 до 5, который для чётных чисел печатает "чёт", для нечётных — "нечёт".', expectedOutput: 'нечёт\nчёт\nнечёт\nчёт\nнечёт', order: 2 },

        // Модуль 2, урок 5 (Условный оператор)
        { id: 't9', lessonId: 'les5', type: 'quiz', question: 'Какое ключевое слово используется для ветки "иначе"?', options: ['else', 'elif', 'then'], correct: 'else', order: 1 },
        { id: 't10', lessonId: 'les5', type: 'code', description: 'Напиши программу, которая запрашивает число и выводит "Положительное", если оно больше нуля.', expectedOutput: 'Положительное', order: 2 }, // с input сложно, поэтому предположим, что проверка без ввода, просто if

        // Урок 6 (Вложенный условный оператор)
        { id: 't11', lessonId: 'les6', type: 'quiz', question: 'Сколько раз выполнится print? x=5\nif x>0:\n    if x>10:\n        print("A")\n    else:\n        print("B")', options: ['0', '1', '2'], correct: '1', order: 1 },
        { id: 't12', lessonId: 'les6', type: 'code', description: 'Напиши код, который по возрасту (переменная age) выводит "ребёнок" (0-12), "подросток" (13-17), "взрослый" (18+).', expectedOutput: 'взрослый', order: 2 }, // нужно задать age

        // Урок 7 (Циклы)
        { id: 't13', lessonId: 'les7', type: 'quiz', question: 'Что выведет цикл for i in range(3): print(i)?', options: ['0 1 2', '1 2 3', '0 1 2 3'], correct: '0 1 2', order: 1 },
        { id: 't14', lessonId: 'les7', type: 'code', description: 'Напиши цикл, который выводит числа от 1 до 5 каждое на новой строке.', expectedOutput: '1\n2\n3\n4\n5', order: 2 },

        // Урок 8 (Циклы продолжение)
        { id: 't15', lessonId: 'les8', type: 'quiz', question: 'Что делает break?', options: ['прерывает цикл', 'переходит к следующей итерации', 'завершает программу'], correct: 'прерывает цикл', order: 1 },
        { id: 't16', lessonId: 'les8', type: 'code', description: 'Напиши цикл while, который выводит числа от 1 до 5. Используй while.', expectedOutput: '1\n2\n3\n4\n5', order: 2 },

        // Урок 9 (Вложенные управляющие конструкции)
        { id: 't17', lessonId: 'les9', type: 'quiz', question: 'Как выйти из вложенного цикла?', options: ['break только внутренний', 'break выйдет из всех', 'нужен метка'], correct: 'break только внутренний', order: 1 },
        { id: 't18', lessonId: 'les9', type: 'code', description: 'Напиши вложенные циклы, которые выводят таблицу умножения от 1 до 3 (каждая строка: "1*1=1" и т.д.).', expectedOutput: '1*1=1\n1*2=2\n1*3=3\n2*1=2\n2*2=4\n2*3=6\n3*1=3\n3*2=6\n3*3=9', order: 2 },

        // Модуль 3, урок 10 (Функции)
        { id: 't19', lessonId: 'les10', type: 'quiz', question: 'Как объявить функцию?', options: ['func name():', 'def name():', 'function name():'], correct: 'def name():', order: 1 },
        { id: 't20', lessonId: 'les10', type: 'code', description: 'Напиши функцию square(x), которая возвращает квадрат числа. Вызови её для числа 5 и выведи результат.', expectedOutput: '25', order: 2 },

        // Урок 11 (Функции продолжение)
        { id: 't21', lessonId: 'les11', type: 'quiz', question: 'Что такое args?', options: ['кортеж аргументов', 'словарь аргументов', 'список'], correct: 'кортеж аргументов', order: 1 },
        { id: 't22', lessonId: 'les11', type: 'code', description: 'Напиши функцию с аргументом по умолчанию greeting(name="мир"), которая печатает "Привет, имя". Вызови без аргументов.', expectedOutput: 'Привет, мир', order: 2 },

        // Урок 12 (random и time)
        { id: 't23', lessonId: 'les12', type: 'quiz', question: 'Какая функция генерирует случайное целое от 1 до 10?', options: ['random.random()', 'random.randint(1,10)', 'random.choice(1,10)'], correct: 'random.randint(1,10)', order: 1 },
        { id: 't24', lessonId: 'les12', type: 'code', description: 'Напиши программу, которая выводит случайное число от 1 до 100.', expectedOutput: '42', order: 2 }, // но точный вывод не угадать, поэтому проверка будет нестрогая, в коде проверки ожидаем любой вывод

        // Урок 13 (Создание модулей)
        { id: 't25', lessonId: 'les13', type: 'quiz', question: 'Как импортировать модуль mymodule?', options: ['import mymodule', 'include mymodule', 'using mymodule'], correct: 'import mymodule', order: 1 },
        { id: 't26', lessonId: 'les13', type: 'code', description: 'Создай модуль с функцией hello() и импортируй его (в одном файле просто определи функцию и вызови).', expectedOutput: 'Hello', order: 2 },

        // Модуль 4, урок 14 (Turtle линейные)
        { id: 't27', lessonId: 'les14', type: 'quiz', question: 'Какая команда двигает черепашку вперёд?', options: ['forward()', 'backward()', 'move()'], correct: 'forward()', order: 1 },
        { id: 't28', lessonId: 'les14', type: 'code', description: 'Напиши код, который рисует квадрат со стороной 100.', expectedOutput: '', order: 2 }, // проверка визуальная, но для автоматической - можно игнорировать

        // Урок 15 (Turtle циклы)
        { id: 't29', lessonId: 'les15', type: 'quiz', question: 'Что нарисует цикл for i in range(36): t.forward(10); t.left(10)?', options: ['круг', 'квадрат', 'спираль'], correct: 'круг', order: 1 },
        { id: 't30', lessonId: 'les15', type: 'code', description: 'Напиши цикл для рисования правильного шестиугольника.', expectedOutput: '', order: 2 },

        // Урок 16 (Turtle условный оператор)
        { id: 't31', lessonId: 'les16', type: 'quiz', question: 'Как проверить, находится ли черепашка в пределах экрана?', options: ['t.xcor()', 't.position()', 'оба'], correct: 'оба', order: 1 },
        { id: 't32', lessonId: 'les16', type: 'code', description: 'Напиши код, который меняет цвет черепашки на красный, если она пересекает границу x>200.', expectedOutput: '', order: 2 },

        // Урок 17 (Проект)
        { id: 't33', lessonId: 'les17', type: 'quiz', question: 'Что обычно используется для заливки цветом в turtle?', options: ['fillcolor()', 'pencolor()', 'bgcolor()'], correct: 'fillcolor()', order: 1 },
        { id: 't34', lessonId: 'les17', type: 'code', description: 'Напиши код, рисующий солнце (жёлтый круг с лучами).', expectedOutput: '', order: 2 },

        // Модуль 5, урок 18 (ООП объекты и методы)
        { id: 't35', lessonId: 'les18', type: 'quiz', question: 'Что такое self в методах класса?', options: ['ссылка на экземпляр', 'имя класса', 'обязательный параметр'], correct: 'ссылка на экземпляр', order: 1 },
        { id: 't36', lessonId: 'les18', type: 'code', description: 'Создай класс Cat с методом meow, который печатает "Мяу!". Создай объект и вызови метод.', expectedOutput: 'Мяу!', order: 2 },

        // Урок 19 (ООП события)
        { id: 't37', lessonId: 'les19', type: 'quiz', question: 'Какая функция в turtle позволяет обработать клик мыши?', options: ['onscreenclick()', 'onclick()', 'click()'], correct: 'onscreenclick()', order: 1 },
        { id: 't38', lessonId: 'les19', type: 'code', description: 'Напиши класс ClickTurtle, который при клике перемещается в точку клика.', expectedOutput: '', order: 2 },

        // Урок 20 (Simple Paint)
        { id: 't39', lessonId: 'les20', type: 'quiz', question: 'Как в turtle поднять перо?', options: ['penup()', 'up()', 'lift()'], correct: 'penup()', order: 1 },
        { id: 't40', lessonId: 'les20', type: 'code', description: 'Создай простой класс Painter, который умеет рисовать линии по движению мыши.', expectedOutput: '', order: 2 },

        // Урок 21 (Классы)
        { id: 't41', lessonId: 'les21', type: 'quiz', question: 'Как называется метод-конструктор в Python?', options: ['__init__', '__new__', '__construct__'], correct: '__init__', order: 1 },
        { id: 't42', lessonId: 'les21', type: 'code', description: 'Создай класс Person с атрибутами name и age, и методом introduce, который выводит "Меня зовут ..."', expectedOutput: 'Меня зовут Анна', order: 2 },

        // Урок 22 (Наследование)
        { id: 't43', lessonId: 'les22', type: 'quiz', question: 'Как создать класс Student, наследующий от Person?', options: ['class Student(Person):', 'class Student extends Person:', 'class Student : Person'], correct: 'class Student(Person):', order: 1 },
        { id: 't44', lessonId: 'les22', type: 'code', description: 'Создай класс Animal с методом speak. От него унаследуй Dog и переопредели метод.', expectedOutput: 'Гав!', order: 2 },

        // Урок 23 (Наследование продолжение)
        { id: 't45', lessonId: 'les23', type: 'quiz', question: 'Что такое MRO?', options: ['порядок разрешения методов', 'множественное наследование', 'метод объекта'], correct: 'порядок разрешения методов', order: 1 },
        { id: 't46', lessonId: 'les23', type: 'code', description: 'Реализуй множественное наследование классов A и B, создай класс C(A,B) и вызови метод.', expectedOutput: '', order: 2 },

        // Модуль 6, урок 24 (Pygame основы)
        { id: 't47', lessonId: 'les24', type: 'quiz', question: 'Какой модуль нужно импортировать для работы с Pygame?', options: ['pygame', 'pg', 'game'], correct: 'pygame', order: 1 },
        { id: 't48', lessonId: 'les24', type: 'code', description: 'Напиши минимальный код для создания окна 400x300.', expectedOutput: '', order: 2 },

        // Урок 25 (Списки)
        { id: 't49', lessonId: 'les25', type: 'quiz', question: 'Как создать список квадратов чисел от 1 до 5?', options: ['[x**2 for x in range(1,6)]', '[x**2 for x in range(5)]', 'list(x**2 for x in 1..5)'], correct: '[x**2 for x in range(1,6)]', order: 1 },
        { id: 't50', lessonId: 'les25', type: 'code', description: 'Создай список из 10 случайных чисел (используй random).', expectedOutput: '', order: 2 },

        // Урок 26 (Fast Clicker ч1)
        { id: 't51', lessonId: 'les26', type: 'quiz', question: 'Какой цикл является главным в игре?', options: ['while True', 'for', 'do while'], correct: 'while True', order: 1 },
        { id: 't52', lessonId: 'les26', type: 'code', description: 'Напиши функцию, которая рисует кнопку (прямоугольник) на экране в pygame.', expectedOutput: '', order: 2 },

        // Урок 27 (Fast Clicker ч2)
        { id: 't53', lessonId: 'les27', type: 'quiz', question: 'Как получить все события из очереди?', options: ['pygame.event.get()', 'pygame.events()', 'pygame.event.poll()'], correct: 'pygame.event.get()', order: 1 },
        { id: 't54', lessonId: 'les27', type: 'code', description: 'Добавь счётчик очков, который увеличивается при клике на кнопку.', expectedOutput: '', order: 2 },

        // Урок 28 (Fast Clicker ч3)
        { id: 't55', lessonId: 'les28', type: 'quiz', question: 'Как сохранить рекорд в файл?', options: ['open().write()', 'save()', 'record()'], correct: 'open().write()', order: 1 },
        { id: 't56', lessonId: 'les28', type: 'code', description: 'Добавь меню с кнопками "Играть" и "Выход".', expectedOutput: '', order: 2 },

        // Урок 29 (Арканоид ч1)
        { id: 't57', lessonId: 'les29', type: 'quiz', question: 'Как задать скорость мяча?', options: ['изменять координаты', 'использовать вектор', 'оба'], correct: 'оба', order: 1 },
        { id: 't58', lessonId: 'les29', type: 'code', description: 'Создай класс Ball с методом move, который изменяет координаты.', expectedOutput: '', order: 2 },

        // Урок 30 (Арканоид ч2)
        { id: 't59', lessonId: 'les30', type: 'quiz', question: 'Как проверить столкновение мяча с платформой?', options: ['rect.colliderect()', 'collide()', 'hit()'], correct: 'rect.colliderect()', order: 1 },
        { id: 't60', lessonId: 'les30', type: 'code', description: 'Реализуй отскок мяча от платформы (изменение скорости по y).', expectedOutput: '', order: 2 },

        // Урок 31 (Арканоид ч3)
        { id: 't61', lessonId: 'les31', type: 'quiz', question: 'Что такое particle effect?', options: ['эффект частиц', 'эффект взрыва', 'оба'], correct: 'оба', order: 1 },
        { id: 't62', lessonId: 'les31', type: 'code', description: 'Добавь простую анимацию разрушения кирпича (например, изменение цвета).', expectedOutput: '', order: 2 },

        // Модуль 7, урок 32 (Воркшоп)
        { id: 't63', lessonId: 'les32', type: 'quiz', question: 'Какая команда создаёт новый репозиторий Git?', options: ['git init', 'git new', 'git start'], correct: 'git init', order: 1 },
        { id: 't64', lessonId: 'les32', type: 'code', description: 'Напиши последовательность команд для коммита изменений.', expectedOutput: '', order: 2 },

        // Урок 33 (TestIT)
        { id: 't65', lessonId: 'les33', type: 'quiz', question: 'Какой фреймворк используется для тестирования в Python?', options: ['unittest', 'pytest', 'оба'], correct: 'оба', order: 1 },
        { id: 't66', lessonId: 'les33', type: 'code', description: 'Напиши тест для функции add(a,b) с использованием assert.', expectedOutput: '', order: 2 },

        // Урок 34 (Simple Paint хакатон)
        { id: 't67', lessonId: 'les34', type: 'quiz', question: 'Какой метод в turtle меняет цвет пера?', options: ['pencolor()', 'color()', 'pen()'], correct: 'pencolor()', order: 1 },
        { id: 't68', lessonId: 'les34', type: 'code', description: 'Создай класс инструмента "Кисть" для рисования.', expectedOutput: '', order: 2 },

        // Урок 35 (Grow Up)
        { id: 't69', lessonId: 'les35', type: 'quiz', question: 'Что такое кликер?', options: ['игра, где нужно кликать', 'программа для кликов', 'оба'], correct: 'оба', order: 1 },
        { id: 't70', lessonId: 'les35', type: 'code', description: 'Реализуй кнопку, при нажатии на которую счёт увеличивается на 1.', expectedOutput: '', order: 2 },

        // Урок 36 (Выпускной)
        { id: 't71', lessonId: 'les36', type: 'quiz', question: 'Что важно в защите проекта?', options: ['презентация', 'код', 'оба'], correct: 'оба', order: 1 },
        { id: 't72', lessonId: 'les36', type: 'code', description: 'Подготовь небольшой скрипт для демонстрации на защите (например, приветствие).', expectedOutput: 'Привет, комиссия!', order: 2 }
    ],

    news: [
        { id: 'n1', title: 'Старт курса', content: 'Добро пожаловать в нашу школу! Сегодня начинается обучение Python.', date: '2026-02-15' },
        { id: 'n2', title: 'Новый модуль по PyGame', content: 'Добавлен модуль по созданию игр. Уже доступны первые уроки!', date: '2026-02-20' },
        { id: 'n3', title: 'Выпускной хакатон', content: 'Регистрация на выпускной хакатон открыта. Успей подать заявку!', date: '2026-03-01' }
    ]
};

// Кэш данных
let cachedData = null;

// Получить данные (с ленивой загрузкой)
function getData() {
    if (cachedData === null) {
        const stored = loadDataFromStorage(); // из storage.js
        cachedData = stored || JSON.parse(JSON.stringify(defaultData)); // копируем, чтобы не мутировать оригинал
    }
    return cachedData;
}

// Обновить данные и сохранить
function updateData(newData) {
    cachedData = newData;
    saveDataToStorage(cachedData);
}
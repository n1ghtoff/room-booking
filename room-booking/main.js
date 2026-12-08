
import { rooms, bookings } from "./data/data.js";

import {
    searchRooms,
    filterByCapacity
} from "./utils/roomUtils.js";

import {
    isRoomAvailable,
    createBooking,
    cancelBooking
} from "./services/bookingService.js";


// =====================================
// 1. АУДИТОРИЯЛАРДЫ ІЗДЕУ
// =====================================

console.log("========== 1. АУДИТОРИЯЛАРДЫ ІЗДЕУ ==========");

const searchResult = searchRooms(rooms, "301");

console.log("301 бойынша іздеу:");
console.log(searchResult);


// =====================================
// 2. СЫЙЫМДЫЛЫҒЫ БОЙЫНША СҮЗГІЛЕУ
// =====================================

console.log("\n========== 2. СҮЗГІЛЕУ ==========");

const capacityResult = filterByCapacity(rooms, 30);

console.log("Сыйымдылығы 30-дан кем емес аудиториялар:");
console.log(capacityResult);


// =====================================
// 3. БРОНДАУҒА АРНАЛҒАН ТЕСТІЛЕР
// =====================================

console.log("\n========== 3. БРОНДАУ ТЕСТІЛЕРІ ==========");


// Тест нәтижесін шығаратын функция

function testBooking(description, candidate) {

    const result = createBooking(rooms, bookings, candidate);

    console.log("\n" + description);

    if (result.success) {

        console.log("Нәтиже: Сәтті — жаңа брондау жасалды");

        console.log("Жаңа брондаулар:");
        console.log(result.bookings);

    } else {

        console.log("Нәтиже: Бас тарту — " + result.error);

    }

}


// 1-тест: №301, 09:30–10:30

testBooking(
    "1-тест: №301, 09:30–10:30",
    {
        id: 2,
        roomId: 1,
        studentName: "John",
        date: "2026-12-10",
        startTime: "09:30",
        endTime: "10:30"
    }
);


// 2-тест: №301, 11:30–12:00

testBooking(
    "2-тест: №301, 11:30–12:00",
    {
        id: 2,
        roomId: 1,
        studentName: "Mike",
        date: "2026-12-10",
        startTime: "11:30",
        endTime: "12:00"
    }
);


// 3-тест: №405, 10:00–11:30

testBooking(
    "3-тест: №405, 10:00–11:30",
    {
        id: 2,
        roomId: 2,
        studentName: "David",
        date: "2026-12-10",
        startTime: "10:00",
        endTime: "11:30"
    }
);


// 4-тест: Уақыт аралығы дұрыс емес

testBooking(
    "4-тест: №301, 11:00–10:00",
    {
        id: 2,
        roomId: 1,
        studentName: "Alex",
        date: "2026-12-10",
        startTime: "11:00",
        endTime: "10:00"
    }
);


// 5-тест: Жүйеде жоқ аудитория

testBooking(
    "5-тест: №999 аудиториясы",
    {
        id: 2,
        roomId: 999,
        studentName: "Sam",
        date: "2026-12-10",
        startTime: "10:00",
        endTime: "11:30"
    }
);


// =====================================
// 4. АУДИТОРИЯНЫҢ ҚОЛЖЕТІМДІЛІГІ
// =====================================

console.log("\n========== 4. ҚОЛЖЕТІМДІЛІК ==========");

const candidate = {
    id: 3,
    roomId: 1,
    studentName: "Tom",
    date: "2026-12-10",
    startTime: "11:30",
    endTime: "12:00"
};

const available = isRoomAvailable(bookings, candidate);

console.log("Аудитория бос па?", available);


// =====================================
// 5. БРОНДАУДЫ ЖОЮ
// =====================================

console.log("\n========== 5. БРОНДАУДЫ ЖОЮ ==========");

const cancelResult = cancelBooking(bookings, 1);

if (cancelResult.success) {

    console.log("Брондау сәтті жойылды");
    console.log(cancelResult.bookings);

} else {

    console.log("Қате: " + cancelResult.error);

}


// =====================================
// БАҒДАРЛАМА АЯҚТАЛДЫ
// =====================================

console.log("\n========== БАҒДАРЛАМА АЯҚТАЛДЫ ==========");

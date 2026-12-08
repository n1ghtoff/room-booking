
// Аудиторияның бос екенін тексеру

export function isRoomAvailable(bookings, candidate) {

    const candidateStart = candidate.startTime;
    const candidateEnd = candidate.endTime;

    // Бір аудитория мен бір күндегі брондауларды тексеру

    const conflict = bookings.some(booking => {

        if (
            booking.roomId !== candidate.roomId ||
            booking.date !== candidate.date
        ) {
            return false;
        }

        // Уақыт аралықтарының қабаттасуын тексеру

        return (
            candidateStart < booking.endTime &&
            booking.startTime < candidateEnd
        );

    });

    return !conflict;

}


// Жаңа брондау жасау

export function createBooking(rooms, bookings, candidate) {

    // 1. Аудиторияның бар екенін тексеру

    const roomExists = rooms.some(room => {
        return room.id === candidate.roomId;
    });

    if (!roomExists) {
        return {
            success: false,
            bookings: bookings,
            error: "Аудитория табылмады"
        };
    }


    // 2. Уақыт аралығын тексеру

    if (candidate.startTime >= candidate.endTime) {
        return {
            success: false,
            bookings: bookings,
            error: "Уақыт аралығы дұрыс емес"
        };
    }


    // 3. Брондау ID қайталанбауын тексеру

    const idExists = bookings.some(booking => {
        return booking.id === candidate.id;
    });

    if (idExists) {
        return {
            success: false,
            bookings: bookings,
            error: "Брондау ID қайталанады"
        };
    }


    // 4. Аудиторияның бос екенін тексеру

    if (!isRoomAvailable(bookings, candidate)) {
        return {
            success: false,
            bookings: bookings,
            error: "Уақыт аралықтары қабаттасады"
        };
    }


    // 5. Жаңа брондау қосу

    const newBookings = [...bookings, candidate];

    return {
        success: true,
        bookings: newBookings,
        error: null
    };

}


// Брондауды ID бойынша жою

export function cancelBooking(bookings, id) {

    const exists = bookings.some(booking => {
        return booking.id === id;
    });

    if (!exists) {
        return {
            success: false,
            bookings: bookings,
            error: "Брондау табылмады"
        };
    }

    const newBookings = bookings.filter(booking => {
        return booking.id !== id;
    });

    return {
        success: true,
        bookings: newBookings,
        error: null
    };

}

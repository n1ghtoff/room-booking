
// Аудиторияларды атауы немесе ID бойынша іздеу

export function searchRooms(rooms, query) {

    const search = String(query).toLowerCase();

    return rooms.filter(room => {
        return (
            room.name.toLowerCase().includes(search) ||
            String(room.id).includes(search)
        );
    });

}


// Аудиторияларды сыйымдылығы бойынша сүзгілеу

export function filterByCapacity(rooms, minCapacity) {

    return rooms.filter(room => {
        return room.capacity >= minCapacity;
    });

}

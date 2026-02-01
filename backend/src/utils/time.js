exports.getBidStatus = (startTime, endTime) => {
    const now = new Date();
    const start = new Date(startTime);
    const end = new Date(endTime);

    if (now < start) return "Draft";
    if (now >= start && now <= end) return "Active";
    return "Closed";
};
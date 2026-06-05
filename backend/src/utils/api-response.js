const success = (data) => ({ success: true, data });
const fail = (message) => ({ success: false, message });

module.exports = { success, fail };

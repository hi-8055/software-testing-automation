const testData = require('../data/login-data.json')

function getAllLoginScenarios() {
    return testData.loginScenarios;
}

function getValidLoginData() {
    return testData.loginScenarios.filter(
        data => data.testSummary === 'Valid Login'
    );
}

function getInvalidLoginData() {
    return testData.loginScenarios.filter(
        data => data.testSummary === 'Invalid Login'
    );
}

module.exports = {
    getAllLoginScenarios,
    getValidLoginData,
    getInvalidLoginData,
};
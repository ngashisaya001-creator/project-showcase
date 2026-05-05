module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.cjs"],
  moduleNameMapper: {
    "\\.(css|less|scss|png|jpg|svg)$": "<rootDir>/__mocks__/fileMock.cjs"
  }
};

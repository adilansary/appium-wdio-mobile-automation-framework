'use strict';

module.exports = {
  BACKPACK: {
    name: 'Sauce Labs Backpack',
    price: '$29.99',
    description: 'carry.allTheThings() with the Sauce Labs Backpack',
  },
  BIKE_LIGHT: {
    name: 'Sauce Labs Bike Light',
    price: '$9.99',
    description: "A red light isn't the desired state in testing but it sure helps",
  },
  BOLT_T_SHIRT: {
    name: 'Sauce Labs Bolt T-Shirt',
    price: '$15.99',
    description: 'Get your testing superhero on with the Sauce Labs Bolt T-Shirt!',
  },
  FLEECE_JACKET: {
    name: 'Sauce Labs Fleece Jacket',
    price: '$49.99',
    description: "It's not every day that you come across a midweight quarter-zip fleece jacket",
  },
  ONESIE: {
    name: 'Sauce Labs Onesie',
    price: '$7.99',
    description: 'Rib snap infant onesie for the junior automation engineer in development',
  },
  T_SHIRT_RED: {
    name: 'Test.allTheThings() T-Shirt (Red)',
    price: '$15.99',
    description: 'This classic Sauce Labs t-shirt is perfect to wear when cozying up',
  },

  VALID_CHECKOUT_INFO: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '10001',
  },

  INVALID_CHECKOUT_INFO: {
    MISSING_FIRSTNAME: { firstName: '', lastName: 'Doe', postalCode: '10001' },
    MISSING_LASTNAME: { firstName: 'John', lastName: '', postalCode: '10001' },
    MISSING_POSTAL: { firstName: 'John', lastName: 'Doe', postalCode: '' },
  },
};

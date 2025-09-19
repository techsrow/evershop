
      import React from 'react';
      import ReactDOM from 'react-dom';
      import { Area } from '@evershop/evershop/components/common';
      import {HydrateFrontStore} from '@evershop/evershop/components/common';
      
import e4135be0287bc3f08994fcf8b6523ad2c from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/catalog/pages/frontStore/all/SearchBox.js';
import e3699e34578f759b47c24f015a3a4a605 from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/all/MiniCart.js';
import e0658e54e9343345a2e99ca4e50d41c9f from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/Checkout.js';
import e3320fdb6a86e54986e444b2a8c3565b3 from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/PaymentStep.js';
import e430228d3b5797c1d4cab7d4446f37e86 from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/ShipmentStep.js';
import ea0d0a98fc5b90b6169e2f510315f1d3a from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/ShippingMethods.js';
import e5f8fa3e599968fafc8f6c0cbcdfc9fe6 from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/ShippingNote.js';
import ed686093ad3aa8136b01c2bb864a11ed9 from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/Summary.js';
import eaaa9a3da1197a5579b92a56d0999ef27 from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/checkout/pages/frontStore/checkout/SummaryMobile.js';
import edd3014414dd5e5842b947f4e30712e90 from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Breadcrumb.js';
import e15c5109384866fcae116d595c8363872 from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Footer.js';
import e9ec4f014f7ff1faf80fec45a07d3b0cf from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/HeadTags.js';
import e457225e6fc37df7d40a905b164665d2b from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Layout.js';
import e6161c8d8d51de5e35b854883ba533d5f from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Logo.js';
import e269125393b5f4d69233e1e9bb3156b5f from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/cms/pages/frontStore/all/Notification.js';
import e71190b1ab2063a254906f46c4672c739 from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/cod/pages/frontStore/checkout/CashOnDelivery.js';
import e2e0bacc950da7fc85062bdefaab5f6d3 from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/customer/pages/frontStore/all/UserIcon.js';
import e2ef5129032109377c7f2f93cab94f11a from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/customer/pages/frontStore/checkout/CustomerInfoStep.js';
import e908133dedb7d260f91ae594f8b922ffe from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/paypal/pages/frontStore/checkout/Paypal.js';
import eb6350324ae7dc8e547ee01c534341e4c from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/modules/stripe/pages/frontStore/checkout/Stripe.js';
import e354d30cfc6857ccd56a619dd54938ac6 from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/extensions/sample/dist/pages/frontStore/all/FreeShippingMessage.js';
import collection_products from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/components/frontStore/widgets/CollectionProducts.js';
import text_block from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/components/frontStore/widgets/TextBlock.js';
import basic_menu from 'file:///C:/Asif/TechSrow/2025/Umar%20Patel/my-shop/node_modules/@evershop/evershop/dist/components/frontStore/widgets/BasicMenu.js';
Area.defaultProps.components = {
  'icon-wrapper': {
    e4135be0287bc3f08994fcf8b6523ad2c: {
      id: 'e4135be0287bc3f08994fcf8b6523ad2c',
      sortOrder: 5,
      component: { default: e4135be0287bc3f08994fcf8b6523ad2c }
    },
    e3699e34578f759b47c24f015a3a4a605: {
      id: 'e3699e34578f759b47c24f015a3a4a605',
      sortOrder: 10,
      component: { default: e3699e34578f759b47c24f015a3a4a605 }
    },
    e2e0bacc950da7fc85062bdefaab5f6d3: {
      id: 'e2e0bacc950da7fc85062bdefaab5f6d3',
      sortOrder: 30,
      component: { default: e2e0bacc950da7fc85062bdefaab5f6d3 }
    }
  },
  content: {
    e0658e54e9343345a2e99ca4e50d41c9f: {
      id: 'e0658e54e9343345a2e99ca4e50d41c9f',
      sortOrder: 10,
      component: { default: e0658e54e9343345a2e99ca4e50d41c9f }
    },
    edd3014414dd5e5842b947f4e30712e90: {
      id: 'edd3014414dd5e5842b947f4e30712e90',
      sortOrder: 0,
      component: { default: edd3014414dd5e5842b947f4e30712e90 }
    }
  },
  checkoutSteps: {
    e3320fdb6a86e54986e444b2a8c3565b3: {
      id: 'e3320fdb6a86e54986e444b2a8c3565b3',
      sortOrder: 20,
      component: { default: e3320fdb6a86e54986e444b2a8c3565b3 }
    },
    e430228d3b5797c1d4cab7d4446f37e86: {
      id: 'e430228d3b5797c1d4cab7d4446f37e86',
      sortOrder: 15,
      component: { default: e430228d3b5797c1d4cab7d4446f37e86 }
    },
    e2ef5129032109377c7f2f93cab94f11a: {
      id: 'e2ef5129032109377c7f2f93cab94f11a',
      sortOrder: 10,
      component: { default: e2ef5129032109377c7f2f93cab94f11a }
    }
  },
  checkoutShippingAddressForm: {
    ea0d0a98fc5b90b6169e2f510315f1d3a: {
      id: 'ea0d0a98fc5b90b6169e2f510315f1d3a',
      sortOrder: 60,
      component: { default: ea0d0a98fc5b90b6169e2f510315f1d3a }
    }
  },
  checkoutSummary: {
    e5f8fa3e599968fafc8f6c0cbcdfc9fe6: {
      id: 'e5f8fa3e599968fafc8f6c0cbcdfc9fe6',
      sortOrder: 50,
      component: { default: e5f8fa3e599968fafc8f6c0cbcdfc9fe6 }
    }
  },
  checkoutPageRight: {
    ed686093ad3aa8136b01c2bb864a11ed9: {
      id: 'ed686093ad3aa8136b01c2bb864a11ed9',
      sortOrder: 10,
      component: { default: ed686093ad3aa8136b01c2bb864a11ed9 }
    }
  },
  beforePlaceOrderButton: {
    eaaa9a3da1197a5579b92a56d0999ef27: {
      id: 'eaaa9a3da1197a5579b92a56d0999ef27',
      sortOrder: 10,
      component: { default: eaaa9a3da1197a5579b92a56d0999ef27 }
    }
  },
  footer: {
    e15c5109384866fcae116d595c8363872: {
      id: 'e15c5109384866fcae116d595c8363872',
      sortOrder: 10,
      component: { default: e15c5109384866fcae116d595c8363872 }
    }
  },
  head: {
    e9ec4f014f7ff1faf80fec45a07d3b0cf: {
      id: 'e9ec4f014f7ff1faf80fec45a07d3b0cf',
      sortOrder: 5,
      component: { default: e9ec4f014f7ff1faf80fec45a07d3b0cf }
    }
  },
  body: {
    e457225e6fc37df7d40a905b164665d2b: {
      id: 'e457225e6fc37df7d40a905b164665d2b',
      sortOrder: 1,
      component: { default: e457225e6fc37df7d40a905b164665d2b }
    },
    e269125393b5f4d69233e1e9bb3156b5f: {
      id: 'e269125393b5f4d69233e1e9bb3156b5f',
      sortOrder: 10,
      component: { default: e269125393b5f4d69233e1e9bb3156b5f }
    },
    e354d30cfc6857ccd56a619dd54938ac6: {
      id: 'e354d30cfc6857ccd56a619dd54938ac6',
      sortOrder: 0,
      component: { default: e354d30cfc6857ccd56a619dd54938ac6 }
    }
  },
  header: {
    e6161c8d8d51de5e35b854883ba533d5f: {
      id: 'e6161c8d8d51de5e35b854883ba533d5f',
      sortOrder: 10,
      component: { default: e6161c8d8d51de5e35b854883ba533d5f }
    }
  },
  checkoutPaymentMethodcod: {
    e71190b1ab2063a254906f46c4672c739: {
      id: 'e71190b1ab2063a254906f46c4672c739',
      sortOrder: 10,
      component: { default: e71190b1ab2063a254906f46c4672c739 }
    }
  },
  checkoutPaymentMethodpaypal: {
    e908133dedb7d260f91ae594f8b922ffe: {
      id: 'e908133dedb7d260f91ae594f8b922ffe',
      sortOrder: 10,
      component: { default: e908133dedb7d260f91ae594f8b922ffe }
    }
  },
  checkoutPaymentMethodstripe: {
    eb6350324ae7dc8e547ee01c534341e4c: {
      id: 'eb6350324ae7dc8e547ee01c534341e4c',
      sortOrder: 10,
      component: { default: eb6350324ae7dc8e547ee01c534341e4c }
    }
  },
  '*': {
    collection_products: {
      id: 'collection_products',
      sortOrder: 0,
      component: { default: collection_products }
    },
    text_block: {
      id: 'text_block',
      sortOrder: 0,
      component: { default: text_block }
    },
    basic_menu: {
      id: 'basic_menu',
      sortOrder: 0,
      component: { default: basic_menu }
    }
  }
} 
ReactDOM.hydrate(
        React.createElement(HydrateFrontStore, null),
        document.getElementById('app')
      );
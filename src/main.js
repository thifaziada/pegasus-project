import { createApp } from 'vue'

import './assets/styles/normalize.css';
import './assets/styles/font-awesome.css';

import App from './App.vue'
import router from './router';
import { createPinia } from 'pinia';
import configureAxios from './axios-config';

import BaseCard from './components/ui-element/BaseCard.vue';
import BaseLogo from './components/ui-element/BaseLogo.vue';
import BaseButton from './components/ui-element/BaseButton.vue';
import BaseRow from './components/ui-element/BaseRow.vue';
import BaseTextSearch from './components/ui-element/BaseTextSearch.vue';
import BasePagination from './components/ui-element/BasePagination.vue';
import BaseTable from './components/ui-element/BaseTable.vue';
import BaseDialog from './components/ui-element/BaseDialog.vue';
import BaseTextInput from './components/ui-element/BaseTextInput.vue';
import BaseTextArea from './components/ui-element/BaseTextArea.vue';
import BaseDropdownInput from './components/ui-element/BaseDropdownInput.vue';
import BaseDropdownSearch from './components/ui-element/BaseDropdownSearch.vue';
import BaseDateSearch from './components/ui-element/BaseDateSearch.vue';
import BaseDateInput from './components/ui-element/BaseDateInput.vue';
import BaseDateTimeInput from './components/ui-element/BaseDateTimeInput.vue';
import BaseNumberInput from './components/ui-element/BaseNumberInput.vue';
import BaseDecimalInput from './components/ui-element/BaseDecimalInput.vue';
import BaseHeader from './components/ui-element/BaseHeader.vue';

let app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
configureAxios(router);


app.component('base-card', BaseCard);
app.component('base-logo', BaseLogo);
app.component('base-button', BaseButton);
app.component('base-row', BaseRow);
app.component('base-text-search', BaseTextSearch);
app.component('base-pagination', BasePagination);
app.component('base-table', BaseTable);
app.component('base-dialog', BaseDialog);
app.component('base-text-input', BaseTextInput);
app.component('base-text-area', BaseTextArea);
app.component('base-dropdown-search', BaseDropdownSearch);
app.component('base-dropdown-input', BaseDropdownInput);
app.component('base-date-search', BaseDateSearch);
app.component('base-date-input', BaseDateInput);
app.component('base-datetime-input', BaseDateTimeInput);
app.component('base-number-input', BaseNumberInput);
app.component('base-decimal-input', BaseDecimalInput);
app.component('base-header', BaseHeader);

app.mount('#app')

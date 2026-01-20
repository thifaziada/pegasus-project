import { useRouter } from 'vue-router';
import { ref } from 'vue';

export default ({closeUrl, store, id, keyName, validationModifier}) => {
    const router = useRouter();
    const validationMessages = ref({});
    const input = ref({});

    const closeDialog = () => router.push(closeUrl);

    const setValidations = validations => {
        for(let validation of validations){
            if(validationModifier){
                validationModifier(validation, validationMessages);
            }
            validationMessages.value[validation.field] = validation.defaultMessage;
        }
    }

    const submitForm = async () => {
        validationMessages.value = {};
        if(id){
            input.value[keyName] = id;
        }
        const {data, status} = await store.upsert({
            payload: input.value,
            keyName
        });
        if(status === 422){
            setValidations(data);
        } else if (status === 200 || status === 201) {
            store.refreshGrid();
            closeDialog();
        }
    }
    return {
        closeDialog,
        submitForm,
        validationMessages,
        input, 
        setValidations
    };
}
import { createRouter, createWebHistory } from "vue-router";
import SchedulePage from "./components/schedule/SchedulePage.vue";
import TheLayout from "./components/layout/TheLayout.vue";
import TrainPage from "./components/train/TrainPage.vue";
import TrainForm from "./components/train/TrainForm.vue";
import TrainDelete from "./components/train/TrainDelete.vue";
import PassengerPage from "./components/passenger/PassengerPage.vue";
import ConflictDialog from "./components/error/ConflictDialog.vue";
import PassengerForm from "./components/passenger/PassengerForm.vue";
import PassengerDelete from "./components/passenger/PassengerDelete.vue";
import ScheduleForm from "./components/schedule/ScheduleForm.vue";
import ScheduleDelete from "./components/schedule/ScheduleDelete.vue";
import ScheduleDetail from "./components/schedule/ScheduleDetail.vue";
import PassengerDetail from "./components/passenger/PassengerDetail.vue";
import ServerErrorPage from "./components/error/ServerErrorPage.vue";
import NotFoundPage from "./components/error/NotFoundPage.vue";
import ScheduleDeletePassenger from "./components/schedule/ScheduleDeletePassenger.vue";

const router = createRouter({
    history: createWebHistory(),
    routes:[
        {
            component:TheLayout,
            path:'/',
            children:[
                {
                    component: SchedulePage,
                    path:'/schedules',
                    alias:'/',
                    meta:{
                        title:'Schedules'
                    },
                    children:[
                        {
                            component:ScheduleForm,
                            path:'form/:id?',
                            props:true
                        },
                        {
                            component:ScheduleDelete,
                            path:'delete/:id',
                            props:true
                        },
                        {
                            component:ConflictDialog,
                            path:'conflict',
                            props:true,
                            name:'scheduleConflict'
                        }
                    ]
                },
                {
                    component:ScheduleDetail,
                    path:'passengerOnBoard/:scheduleId',
                    props:true,
                    name: 'scheduleDetail',
                    children:[
                        {
                            component:ScheduleDeletePassenger,
                            path:'delete/:username',
                            props:true,
                        }
                    ]
                },
                {
                    component: PassengerPage,
                    path:'/passengers',
                    meta:{
                        title:'Passengers'
                    }, 
                    children:[
                        {
                            component:PassengerForm,
                            path:'form/:username?',
                            props:true
                        },
                        {
                            component:PassengerDelete,
                            path:'delete/:username',
                            props:true
                        },
                        {
                            component:ConflictDialog,
                            path:'conflict',
                            props:true,
                            name:'passengerConflict'
                        }
                    ]
                },
                {
                    component:PassengerDetail,
                    path:'boarding/:username',
                    props:true
                },
                {
                    component: TrainPage,
                    path:'/trains',
                    meta:{
                        title:'Trains'
                    },
                    children:[
                        {
                            component:TrainForm,
                            path:'form/:code?',
                            props:true
                        },
                        {
                            component:TrainDelete,
                            path:'delete/:code',
                            props:true
                        },
                        {
                            component:ConflictDialog,
                            path:'conflict',
                            props:true,
                            name:'trainConflict'
                        }
                    ]
                }
            ]
        },
        {
            component:ServerErrorPage,
            path:'/serverError'
        },
        {
            component: NotFoundPage,
            path:'/:notFound(.*)' 
        }
    ]
})

export default router;
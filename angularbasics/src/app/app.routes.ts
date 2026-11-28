import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { DatabindingComponent } from './components/databinding/databinding.component';
import { PipesComponent } from './components/pipes/pipes.component';
import { DirectivesComponent } from './components/directives/directives.component';
import { InputandoutputComponent } from './components/inputandoutput/inputandoutput.component';
import { LifecycleComponent } from './components/lifecycle/lifecycle.component';
import { ServiceComponent } from './components/service/service.component';
import { ProductApiComponent } from './components/product-api/product-api.component';
import { FormHandling1Component } from './components/form-handling-1/form-handling-1.component';
import { FormHandling2Component } from './components/form-handling-2/form-handling-2.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { authGuardGuard } from './guards/auth-guard.guard';
import { BookComponent } from './components/book/book.component';
import { BookdetailComponent } from './components/bookdetail/bookdetail.component';
import { AddbookComponent } from './components/addbook/addbook.component';
import { authChildGuard } from './guards/auth-child.guard';
import { ProfileComponent } from './components/profile/profile.component';
import { authDeactivateGuard } from './guards/auth-deactivate.guard';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { AdminComponent } from './components/admin/admin.component';
import { authMatchGuard } from './guards/auth-match.guard';
import { SignalComponent } from './components/signal/signal.component';

export const routes: Routes = [
    {
        path:"",
        component:HomeComponent
    },
    {
        path:'data-binding',
        component:DatabindingComponent,
        canActivate:[authGuardGuard]
    },
    {
        path:'pipes',
        component:PipesComponent
    },
    {
        path:'directives',
        component:DirectivesComponent
    },
    {
        path:'input-and-output',
        component:InputandoutputComponent
    },
    {
        path:'lifecycle',
        component:LifecycleComponent
    },
    {
        path:'service',
        component:ServiceComponent
    },
    {
        path:'product-api',
        component:ProductApiComponent
    },
    {
        path:'form-handling-1',
        component:FormHandling1Component
    },
    {
        path:'form-handling-2',
        component:FormHandling2Component
    }
    // ,
    // {
    //     path:'product-detail/:id',
    //     component:ProductDetailComponent
    // }
    ,
    {
        path:'books',
        component:BookComponent,
         canActivateChild:[authChildGuard],
        children:[
            {
                path:'detail',
                component:BookdetailComponent
            },
            {
                path:'add-book',
                component:AddbookComponent
            }
        ]
    },
    {
        path:'profile',
        component:ProfileComponent,
        canDeactivate:[authDeactivateGuard]
    },

    {
        path:'admin',
        loadComponent:
        ()=>import('./components/admin/admin.component').then(c=>c.AdminComponent),
        canMatch:[authMatchGuard]
    },
    {
        path:'signals',
        component:SignalComponent
    },
    {
        path:"**",
        component:NotFoundComponent
    }
];

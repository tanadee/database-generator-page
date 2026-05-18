import{a as v,b as G}from"./chunk-4FL4WTGA.js";import{a as f,c as N,d,e as D,f as S,g as _,h as g,i as b,n as U}from"./chunk-E7PVTNVR.js";import{E as p,F as i,G as n,H as I,I as C,K as a,L as A,_ as c,i as E,n as T,r as l,v as s,w as R,x as u}from"./chunk-I3VJDVDY.js";import"./chunk-DGAILPFQ.js";var h=`CREATE TABLE \r
    STRUCTURE_UNIT_COST \r
    ( \r
        ID        BIGINT NOT NULL PRIMARY KEY, \r
        PARENT_ID BIGINT REFERENCES STRUCTURE_UNIT_COST(ID), \r
        CODE      VARCHAR(6) NOT NULL UNIQUE, \r
        LEVEL     INTEGER NOT NULL, \r
        NAME VARGRAPHIC(200 CODEUNITS16),\r
        START_DATE TIMESTAMP, \r
        IS_ACTIVE  BOOLEAN, \r
        DESCRIPTION VARGRAPHIC(500 CODEUNITS16), \r
        CREATED_BY   VARCHAR(100), \r
        CREATED_DATE TIMESTAMP, \r
        UPDATED_BY   VARCHAR(100), \r
        UPDATED_DATE TIMESTAMP, \r
        CRITERIA_ID VARCHAR(1) REFERENCES RDB_BOQ_CRITERIA(BOQ_CRITERIA_ID),\r
        FACTOR_F_TYPE_ID CHARACTER REFERENCES FACTOR_F_TYPE(TYPE_ID),\r
        UNIT_ID INTEGER REFERENCES MASTER_UNIT(UNIT_ID)\r
    )`;var O=(()=>{let e=class e{constructor(o){this.eventLogger=o,this.formGroup=new D({createTable:new S(v.public?"":h,{nonNullable:!0})}),this.lastResult=T("")}onSubmit(){if(!this.formGroup.valid)return;let o=this.formGroup.getRawValue();this.lastResult.set(DatabaseGenerator.AddCreateTable(o.createTable)),this.eventLogger.featureUse("Import Create Table","Import Create Table")}};e.\u0275fac=function(r){return new(r||e)(s(G))},e.\u0275cmp=R({type:e,selectors:[["ng-component"]],standalone:!1,decls:10,vars:2,consts:[[3,"ngSubmit","formGroup"],[1,"form-group"],["formControlName","createTable",1,"form-control"],["type","submit",1,"btn","btn-primary"]],template:function(r,m){r&1&&(i(0,"div")(1,"form",0),C("ngSubmit",function(){return m.onSubmit()}),i(2,"div",1)(3,"label"),a(4,"Create Table Statement"),n(),I(5,"textarea",2),n(),i(6,"button",3),a(7,"CreateTable"),n()(),i(8,"samp"),a(9),n()()),r&2&&(l(),p("formGroup",m.formGroup),l(8),A(m.lastResult()))},dependencies:[_,f,N,d,g,b],encapsulation:2});let t=e;return t})(),K=(()=>{let e=class e{};e.\u0275fac=function(r){return new(r||e)},e.\u0275mod=u({type:e}),e.\u0275inj=E({imports:[U,c.forChild([{path:"",component:O}])]});let t=e;return t})();export{O as ImportCreateTableComponent,K as ImportCreateTableModule};

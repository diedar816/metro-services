import React from 'react';
import StartMenu from '../Listitems/StartMenu';
import ToReport from '../Listitems/ToReport';
import ContactCenter from '../Listitems/ContactCenter';
import WhereAndHowToReport from '../Listitems/WhereAndHowToReport';
import CorrespondenceWindows from '../Listitems/CorrespondenceWindows';
import ProceduresAndServices from '../Listitems/ProceduresAndServices';
import DignifiedTreatmentLetter from '../Listitems/DignifiedTreatmentLetter';
import PQRS from '../Listitems/PQRS';

import {
    Route 
  } from "react-router-dom";
import OnlineInventory from '../OnlineInventory/OnlineInventory';
 

export default function Routers() {
  return (
    <React.Fragment>

          <Route exact path="/">
            <OnlineInventory/>
          </Route>
     
          <Route exact path="/toreport">
            <ToReport />
          </Route>

          <Route path="/contactcenter">
            <ContactCenter />
          </Route>
          
          <Route path="/whereandhowtoreport">
            <WhereAndHowToReport />
          </Route>
  
          <Route path="/correspondencewindows">
            <CorrespondenceWindows />
          </Route>
            
          <Route path="/proceduresandservices">
            <ProceduresAndServices />
          </Route>

          <Route path="/DignifiedTreatmentLetter">
            <DignifiedTreatmentLetter />
          </Route>

          <Route path="/pqrs">
            <PQRS />
          </Route>

    </React.Fragment>
  );
}
/* Event photos: preserve natural aspect ratios; load new files from one GitHub upload folder. */
(() => {
  "use strict";
  const root="/assets/gallery/uploads/";
  // Display the complete user-approved conference batch; preserve all other existing event entries.
  // Verified in GitHub's 32-photo upload branch and merged into production main.
  // This manifest avoids depending on unauthenticated GitHub API requests.
  const verifiedUploads=[
    {"src": "/assets/gallery/uploads/great-lakes-summit-2026-group.jpg", "group": "Great Lakes Data, AI & Analytics Summit 2026 · Troy", "caption": "Mou Rakshit with attendees at the Great Lakes Data, AI & Analytics Summit · Microsoft Fabric Real-Time Intelligence and GenAI · Troy Marriott, Troy, Michigan · April 9, 2026", "eventDate": "2026-04-09", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8561.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Conversational Search, Governed Data Discovery, and Quality Research · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8562.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Conference presentation at Enterprise Search & Discovery 2026 · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8563.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Conference presentation at Enterprise Search & Discovery 2026 · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8564.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Working through an example of evidence-backed answers · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8565.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Conference presentation at Enterprise Search & Discovery 2026 · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8566.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Mou Rakshit presenting at Enterprise Search & Discovery 2026 · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8568.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Conference presentation at Enterprise Search & Discovery 2026 · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8569.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Conference presentation at Enterprise Search & Discovery 2026 · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8570.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Conference presentation at Enterprise Search & Discovery 2026 · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8571.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Mou Rakshit and Jonathan Thill during the shared session · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8573.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Conference presentation at Enterprise Search & Discovery 2026 · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8574.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "After the session at Enterprise Search & Discovery 2026 · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8576.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Enterprise Search & Discovery 2026 conference program · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/IMG_8577.jpeg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Entrance to Salon D at Enterprise Search & Discovery 2026 · November 17, 2026", "uploaded": true, "showCaption": true},
    {"src": "/assets/gallery/uploads/enterprise-search-discovery-2026-speaker-badge.jpg", "group": "Enterprise Search & Discovery 2026 · Washington, DC", "caption": "Mou Rakshit’s Enterprise Search & Discovery 2026 speaker badge · November 17, 2026", "uploaded": true, "showCaption": true},

    {"src": "/assets/gallery/uploads/mcaps-training-2025.jpg", "group": "Microsoft MCAPS Training \u00b7 2025", "caption": "Mou Rakshit at the Unlocking Data Management and AI Workshop \u00b7 Microsoft MCAPS Training, 2025", "uploaded": true},
    {"src": "/assets/gallery/uploads/trine-2026-11-07-classroom.jpeg", "group": "Trine University \u00b7 November 7, 2026", "caption": "Group case-study activities during the Data Mining and Data Visualization class \u00b7 Trine University, November 7, 2026", "uploaded": true},
    {"src": "/assets/gallery/uploads/trine-2026-11-07-group.jpeg", "group": "Trine University \u00b7 November 7, 2026", "caption": "Mou Rakshit with students after the in-person class \u00b7 Trine University, November 7, 2026", "uploaded": true},
    {
      "src": "/assets/gallery/uploads/IMG_5100.jpg",
      "group": "Other conference and community events",
      "caption": "Conference and community photograph",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/IMG_5120.jpg",
      "group": "Other conference and community events",
      "caption": "Conference and community photograph",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/IMG_5252.jpg",
      "group": "Other conference and community events",
      "caption": "Conference and community photograph",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/IMG_5286.jpg",
      "group": "Other conference and community events",
      "caption": "Conference and community photograph",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/IMG_5289.jpg",
      "group": "Other conference and community events",
      "caption": "Conference and community photograph",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/IMG_5357.jpg",
      "group": "Other conference and community events",
      "caption": "Conference and community photograph",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/IMG_5359.jpg",
      "group": "Other conference and community events",
      "caption": "Conference and community photograph",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/IMG_5416.jpg",
      "group": "Other conference and community events",
      "caption": "Conference and community photograph",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/IMG_5472.jpg",
      "group": "Other conference and community events",
      "caption": "Conference and community photograph",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/IMG_5475.jpg",
      "group": "Other conference and community events",
      "caption": "Conference and community photograph",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/atlanta.jfif",
      "group": "Atlanta",
      "caption": "Photo from Atlanta",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/databricks1.jfif",
      "group": "Databricks events",
      "caption": "Photo from Databricks events",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/dayofdata.jpg",
      "group": "Day of Data — event to confirm",
      "caption": "Photo from Day of Data — event to confirm",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/dayofdatadetroit1.jfif",
      "group": "Day of Data Detroit",
      "caption": "Photo from Day of Data Detroit",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/dayofdatadetroit2.jfif",
      "group": "Day of Data Detroit",
      "caption": "Photo from Day of Data Detroit",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/dayofdatadetroit3.jfif",
      "group": "Day of Data Detroit",
      "caption": "Photo from Day of Data Detroit",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/dayofdatadetroit4.jfif",
      "group": "Day of Data Detroit",
      "caption": "Photo from Day of Data Detroit",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/dayofdatadetroit5.jfif",
      "group": "Day of Data Detroit",
      "caption": "Photo from Day of Data Detroit",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/dayofdatadetroit6.jfif",
      "group": "Day of Data Detroit",
      "caption": "Photo from Day of Data Detroit",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/dbx2.jfif",
      "group": "Databricks events",
      "caption": "Photo from Databricks events",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/dbx4.jfif",
      "group": "Databricks events",
      "caption": "Photo from Databricks events",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/fabric.jpg",
      "group": "Microsoft Fabric",
      "caption": "Photo from Microsoft Fabric",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/houston1.jfif",
      "group": "Houston",
      "caption": "Photo from Houston",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/houston2.jfif",
      "group": "Houston",
      "caption": "Photo from Houston",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/houston3.jfif",
      "group": "Houston",
      "caption": "Photo from Houston",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/houston4.jfif",
      "group": "Houston",
      "caption": "Photo from Houston",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/richmond.jfif",
      "group": "Richmond",
      "caption": "Photo from Richmond",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/womenindata1.jfif",
      "group": "Women in Data",
      "caption": "Photo from Women in Data",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/womenindata2.jfif",
      "group": "Women in Data",
      "caption": "Photo from Women in Data",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/womenindata3.jfif",
      "group": "Women in Data",
      "caption": "Photo from Women in Data",
      "uploaded": true
    },
    {
      "src": "/assets/gallery/uploads/womenindata4.jfif",
      "group": "Women in Data",
      "caption": "Photo from Women in Data",
      "uploaded": true
    }
  ];
  const curated=[
    {src:"/assets/events/2026-10-30-mitechcon-oakland/mitechcon-group-photo.webp",group:"MITechCon 2026 · Oakland University",caption:"MITechCon attendee photograph at Oakland University · October 30, 2026"},
    {src:"/assets/events/2026-10-30-mitechcon-oakland/mitechcon-genie-demo.webp",group:"MITechCon 2026 · Oakland University",caption:"Demonstrating Databricks Genie during a MITechCon technical session · October 30, 2026"},
    {src:"/assets/events/2026-10-30-mitechcon-oakland/mitechcon-discussion.webp",group:"MITechCon 2026 · Oakland University",caption:"Presenting Genie insights during MITechCon · October 30, 2026"},
    {src:"/assets/events/2026-10-30-mitechcon-oakland/mitechcon-speaking-podium.webp",group:"MITechCon 2026 · Oakland University",caption:"Speaking at the Oakland University lectern during MITechCon · October 30, 2026"},
    {src:"/assets/events/2026-10-30-mitechcon-oakland/mitechcon-session-stage.webp",group:"MITechCon 2026 · Oakland University",caption:"MITechCon presentation on Microsoft Fabric and real-time intelligence · October 30, 2026"},
    {src:"/assets/events/2026-10-30-mitechcon-oakland/mitechcon-conference-backdrop.webp",group:"MITechCon 2026 · Oakland University",caption:"Photograph at the MITechCon conference photo wall · October 30, 2026"},
    {src:"/assets/events/2026-10-30-mitechcon-oakland/mitechcon-conference-portrait.webp",group:"MITechCon 2026 · Oakland University",caption:"MITechCon speaker portrait · October 30, 2026"},
    {src:"/assets/events/2026-10-30-mitechcon-oakland/mitechcon-podium-demo.webp",group:"MITechCon 2026 · Oakland University",caption:"At the podium during MITechCon · October 30, 2026"},
    {src:"/assets/events/2026-10-30-mitechcon-oakland/mitechcon-platform-architecture.webp",group:"MITechCon 2026 · Oakland University",caption:"Discussing an enterprise data platform diagram at MITechCon · October 30, 2026"},
    {src:"/assets/events/2026-10-21-southfield-genie/southfield-genie-8372.webp",group:"Southfield Genie meetup",caption:"Genie Agent live demonstration · Southfield, October 2026"},
    {src:"/assets/events/2026-10-21-southfield-genie/southfield-genie-8387.webp",group:"Southfield Genie meetup",caption:"Discussing Genie Agents with attendees · Southfield"},
    {src:"/assets/events/2026-10-21-southfield-genie/southfield-genie-8378.webp",group:"Southfield Genie meetup",caption:"Audience following the Southfield technical session"},
    {src:"/assets/events/2026-10-21-southfield-genie/southfield-genie-8383.webp",group:"Southfield Genie meetup",caption:"The Southfield meetup audience"},
    {src:"/assets/events/2026-10-21-southfield-genie/southfield-genie-8373.webp",group:"Southfield Genie meetup",caption:"Genie Agent configuration discussion"},
    {src:"/assets/events/2026-10-21-southfield-genie/southfield-genie-8377.webp",group:"Southfield Genie meetup",caption:"Southfield meetup room"},
    {src:"/assets/day-of-data-detroit-2026-databricks-genie-clear.webp",group:"Day of Data Detroit",caption:"Databricks Genie presentation · Day of Data Detroit 2026"},
    {src:"/assets/day-of-data-detroit-2026-audience-clear.webp",group:"Day of Data Detroit",caption:"Audience at Day of Data Detroit 2026"},
    {src:"/assets/day-of-data-detroit-2026-community-group-clear.webp",group:"Day of Data Detroit",caption:"Community gathering · Day of Data Detroit 2026"},
    {src:"/assets/day-of-data-detroit-2026-speaker-clear.webp",group:"Day of Data Detroit",caption:"Technical presentation · Day of Data Detroit 2026"},
    {src:"/assets/fabcon-2025-stage.webp",group:"FabCon 2025",caption:"Speaking at Microsoft Fabric Community Conference 2025"},
    {src:"/assets/fabcon-2025-session-card.webp",group:"FabCon 2025",caption:"FabCon 2025 session evidence"}
  ];
  // Only known event dates are used for chronology. An event date is not an EXIF capture date.
  const dateByEvent={
    "Enterprise Search & Discovery 2026 \u00b7 Washington, DC":"2026-11-17",
    "Trine University · November 7, 2026":"2026-11-07",
    "MITechCon 2026 · Oakland University":"2026-10-30",
    "Southfield Genie meetup":"2026-10-21",
    "Day of Data Detroit":"2026-09-12",
    "FabCon 2025":"2025-03-31"
  };
  // Curated visual-first order: large conference/teaching audiences first, then
  // presentations to smaller rooms and finally attendee/group photographs.
  // Filenames are internal identifiers only; they never appear on the website.
  // This order was reviewed against the original accessible photos, not upload dates.
  const audienceFirstPaths=[
    "/assets/fabcon-2025-stage.webp",
    "/assets/gallery/uploads/womenindata2.jfif",
    "/assets/gallery/uploads/womenindata4.jfif",
    "/assets/gallery/uploads/womenindata3.jfif",
    "/assets/gallery/uploads/dayofdata.jpg",
    "/assets/gallery/uploads/dayofdatadetroit1.jfif",
    "/assets/gallery/uploads/dayofdatadetroit3.jfif",
    "/assets/day-of-data-detroit-2026-audience-clear.webp",
    "/assets/gallery/uploads/dayofdatadetroit6.jfif",
    "/assets/gallery/uploads/womenindata1.jfif",
    "/assets/gallery/uploads/dayofdatadetroit4.jfif",
    "/assets/gallery/uploads/dayofdatadetroit5.jfif",
    "/assets/gallery/uploads/great-lakes-summit-2026-group.jpg",
    "/assets/events/2026-10-21-southfield-genie/southfield-genie-8378.webp",
    "/assets/day-of-data-detroit-2026-databricks-genie-clear.webp",
    "/assets/gallery/uploads/dayofdatadetroit2.jfif",
    "/assets/day-of-data-detroit-2026-community-group-clear.webp",
    "/assets/events/2026-10-30-mitechcon-oakland/mitechcon-group-photo.webp",
    "/assets/events/2026-10-30-mitechcon-oakland/mitechcon-genie-demo.webp",
    "/assets/events/2026-10-30-mitechcon-oakland/mitechcon-discussion.webp",
    "/assets/events/2026-10-30-mitechcon-oakland/mitechcon-speaking-podium.webp",
    "/assets/events/2026-10-30-mitechcon-oakland/mitechcon-session-stage.webp",
    "/assets/events/2026-10-30-mitechcon-oakland/mitechcon-conference-backdrop.webp",
    "/assets/events/2026-10-30-mitechcon-oakland/mitechcon-conference-portrait.webp",
    "/assets/events/2026-10-30-mitechcon-oakland/mitechcon-podium-demo.webp",
    "/assets/events/2026-10-30-mitechcon-oakland/mitechcon-platform-architecture.webp",
    "/assets/events/2026-10-21-southfield-genie/southfield-genie-8383.webp",
    "/assets/events/2026-10-21-southfield-genie/southfield-genie-8377.webp",
    "/assets/events/2026-10-21-southfield-genie/southfield-genie-8372.webp",
    "/assets/events/2026-10-21-southfield-genie/southfield-genie-8373.webp",
    "/assets/events/2026-10-21-southfield-genie/southfield-genie-8387.webp",
    "/assets/day-of-data-detroit-2026-speaker-clear.webp",
    "/assets/gallery/uploads/houston3.jfif",
    "/assets/gallery/uploads/houston2.jfif",
    "/assets/gallery/uploads/houston4.jfif",
    "/assets/gallery/uploads/houston1.jfif",
    "/assets/gallery/uploads/databricks1.jfif",
    "/assets/gallery/uploads/dbx2.jfif",
    "/assets/gallery/uploads/atlanta.jfif",
    "/assets/gallery/uploads/dbx4.jfif",
    "/assets/gallery/uploads/richmond.jfif"
  ];
  const priorityIndex=new Map(audienceFirstPaths.map((src,index)=>[src,index]));
  function audienceFirst(items){
    return items.map((item,order)=>({
      ...item,
      eventDate:item.eventDate||dateByEvent[item.group]||null,
      originalOrder:order
    })).sort((a,b)=>{
      const pa=priorityIndex.has(a.src)?priorityIndex.get(a.src):Number.MAX_SAFE_INTEGER;
      const pb=priorityIndex.has(b.src)?priorityIndex.get(b.src):Number.MAX_SAFE_INTEGER;
      return pa-pb||a.originalOrder-b.originalOrder;
    });
  }
  function monthYear(date){
    if(!date)return "";
    const [y,m]=date.split("-").map(Number);
    return new Date(Date.UTC(y,m-1,1)).toLocaleDateString("en-US",{timeZone:"UTC",month:"short",year:"numeric"});
  }
  function displayCaption(item){
    if(item.showCaption)return item.caption;
    if(item.uploaded)return item.group+(item.eventDate?" · "+monthYear(item.eventDate):"");
    return item.caption;
  }
  function addImage(src,alt,loading){
    const img=document.createElement("img");img.src=src;img.alt=alt;img.loading=loading||"lazy";img.decoding="async";img.onerror=()=>{img.closest("figure")?.remove();};return img;
  }
  function initRotator(items){
    const host=document.getElementById("photo-rotator");if(!host||!items.length)return;
    const image=host.querySelector("img"),caption=host.querySelector("[data-caption]"),counter=document.getElementById("photo-count"),prev=document.querySelector(".slideshow-controls [data-prev]"),next=document.querySelector(".slideshow-controls [data-next]"),pause=host.querySelector("[data-pause]");
    const slides=items.filter(x=>/\.(png|jpe?g|jfif|webp|gif)$/i.test(x.src)).slice(0,65);let ix=0;let playing=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;let timer;
    function draw(){const it=slides[ix];if(!it)return;image.src=it.src;image.alt=it.caption;caption.textContent=displayCaption(it);counter.textContent=(ix+1)+" of "+slides.length;}
    function advance(n){ix=(ix+n+slides.length)%slides.length;draw();}
    function stop(){if(timer)clearInterval(timer);timer=undefined;}
    function start(){stop();if(playing&&slides.length>1)timer=setInterval(()=>{if(!document.hidden)advance(1);},5200);}
    prev?.addEventListener("click",()=>{advance(-1);start();});next?.addEventListener("click",()=>{advance(1);start();});
    pause?.addEventListener("click",()=>{playing=!playing;pause.textContent=playing?"Pause":"Play";pause.setAttribute("aria-pressed",String(!playing));start();});
    // Keep playing while the cursor is over the photo; hovering previously froze the carousel.
    host.style.cursor="pointer";
    host.setAttribute("tabindex","0");
    host.setAttribute("aria-label","Speaking and audience photo slideshow. Click the picture to advance, or use left and right arrow keys.");
    host.addEventListener("click",ev=>{if(ev.target.closest("button"))return;advance(1);start();});
    host.addEventListener("keydown",ev=>{if(ev.target!==host)return;if(ev.key==="ArrowRight"||ev.key==="ArrowLeft"){ev.preventDefault();advance(ev.key==="ArrowRight"?1:-1);start();}});
    document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();else start();});
    if(pause){pause.textContent=playing?"Pause":"Play";pause.setAttribute("aria-pressed",String(!playing));}
    draw();start();
  }
  function initGallery(items){
    const list=document.getElementById("photo-grid"),selector=document.getElementById("photo-group");if(!list)return;
    if(selector)selector.replaceChildren();
    const groupsList=["All events",...new Set(items.map(i=>i.group))];
    if(selector)groupsList.forEach(g=>{const o=document.createElement("option");o.textContent=g;o.value=g;selector.appendChild(o);});
    // A click opens an actual slideshow instead of leaving a static gallery tile.
    const viewer=document.createElement("dialog");
    viewer.className="gallery-lightbox";
    viewer.setAttribute("aria-label","Conference photo slideshow");
    viewer.innerHTML='<div class="gallery-viewer"><button type="button" class="gallery-close" aria-label="Close slideshow">Close ×</button><figure><img alt=""><figcaption aria-live="polite"></figcaption></figure><div class="gallery-viewer-controls"><button type="button" data-back>← Previous</button><span class="gallery-viewer-count"></span><button type="button" data-forward>Next →</button><button type="button" data-toggle aria-pressed="false">Pause</button></div></div>';
    document.body.appendChild(viewer);
    const picture=viewer.querySelector("img"),label=viewer.querySelector("figcaption"),counter=viewer.querySelector(".gallery-viewer-count");
    let visible=[],index=0,timer=null,playing=true;
    function stop(){if(timer!==null){clearInterval(timer);timer=null;}}
    function draw(){const it=visible[index];if(!it)return;picture.src=it.src;picture.alt=it.caption;label.textContent=displayCaption(it);counter.textContent=(index+1)+" of "+visible.length;}
    function advance(delta){if(!visible.length)return;index=(index+delta+visible.length)%visible.length;draw();}
    function start(){stop();if(playing&&viewer.open&&visible.length>1)timer=setInterval(()=>{if(!document.hidden)advance(1);},5200);}
    function openPhoto(i){index=i;playing=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;viewer.querySelector("[data-toggle]").textContent=playing?"Pause":"Play";viewer.querySelector("[data-toggle]").setAttribute("aria-pressed",String(!playing));draw();viewer.showModal();start();}
    viewer.querySelector(".gallery-close").addEventListener("click",()=>viewer.close());
    viewer.querySelector("[data-back]").addEventListener("click",()=>{advance(-1);start();});
    viewer.querySelector("[data-forward]").addEventListener("click",()=>{advance(1);start();});
    viewer.querySelector("[data-toggle]").addEventListener("click",ev=>{playing=!playing;ev.currentTarget.textContent=playing?"Pause":"Play";ev.currentTarget.setAttribute("aria-pressed",String(!playing));start();});
    viewer.addEventListener("close",stop);
    viewer.addEventListener("click",ev=>{if(ev.target===viewer)viewer.close();});
    viewer.addEventListener("keydown",ev=>{if(ev.key==="ArrowRight"||ev.key==="ArrowLeft"){ev.preventDefault();advance(ev.key==="ArrowRight"?1:-1);start();}});
    document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();else if(viewer.open)start();});
    function render(){
      const selected=selector?.value||"All events";
      visible=items.filter(i=>selected==="All events"||i.group===selected);
      const count=document.querySelector("[data-added-count]");
      if(count)count.textContent=selected==="Enterprise Search & Discovery 2026 · Washington, DC"?visible.length+" conference photographs":visible.length+(visible.length===1?" photograph":" photographs");
      list.replaceChildren();
      visible.forEach((it,i)=>{
        const fig=document.createElement("figure"),btn=document.createElement("button");
        if(it.group==="Enterprise Search & Discovery 2026 · Washington, DC")fig.classList.add("enterprise-search-photo");
        btn.className="gallery-photo-open";btn.type="button";btn.setAttribute("aria-label","View "+it.caption+" in slideshow");btn.appendChild(addImage(it.src,it.caption));
        btn.addEventListener("click",()=>openPhoto(i));
        const cap=document.createElement("figcaption");cap.textContent=displayCaption(it);
        fig.appendChild(btn);fig.appendChild(cap);list.appendChild(fig);
      });
    }
    const eventGroups={
      "enterprise-search-discovery-2026":"Enterprise Search & Discovery 2026 · Washington, DC",
      "great-lakes-summit-2026":"Great Lakes Data, AI & Analytics Summit 2026 · Troy"
    };
    const requestedEvent=new URLSearchParams(window.location.search).get("event");
    if(selector&&eventGroups[requestedEvent])selector.value=eventGroups[requestedEvent];
    if(selector)selector.onchange=render;render();
  }
  // Render immediately from the verified manifest, even when GitHub's API is slow or rate-limited.
  const initial=audienceFirst([...curated,...verifiedUploads]);
  // The new in-person group leads the homepage; the meeting screenshot stays at the gallery bottom.
  const openingPhoto={src:"/assets/gallery/uploads/past-event-group.webp",group:"Learning together",caption:"A group moment from a past learning event.",showCaption:true};
  initRotator([openingPhoto,...initial.filter(p=>!/session-card/.test(p.src))]);
  initGallery(initial);


})();



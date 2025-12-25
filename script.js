let opened = false;

function openEnvelope(){
  if(!opened){
    document.querySelector('.envelope').classList.add('open');
    opened = true;
  } else {
    window.location.href = "https://www.canva.com/design/DAG8bkEuP-Q/fkQ9swgVbAc2sFoQEtRWKA/edit?utm_content=DAG8bkEuP-Q&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton";
  }
}

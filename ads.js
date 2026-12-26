window.Ads={get on(){return typeof ADSGRAM_BLOCK!=='undefined'&&!!ADSGRAM_BLOCK},busy:false,
async watch(){if(this.busy)return false;this.busy=true;try{this.c=this.c||window.Adsgram.init({blockId:ADSGRAM_BLOCK});await this.c.show();return true}catch(e){return false}finally{this.busy=false}}};

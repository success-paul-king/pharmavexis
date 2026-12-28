import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {readFileSync,writeFileSync} from 'node:fs'
export default defineConfig({
 base:'./',
 plugins:[react(),tailwindcss(),{
 name:'portable-preview',
 apply:'build',
 closeBundle(){
 const page='dist/index.html'
 const html=readFileSync(page,'utf8').replace('rel="stylesheet" crossorigin','rel="stylesheet"')
 writeFileSync(page,html.replace(/<script type="module" crossorigin src="\.\/([^"]+)"><\/script>/,(_,path)=>
 '<script type="module">'+readFileSync('dist/'+path,'utf8').replace(/<\/script/gi,'<\\/script')+'</script>'))
 }
 }],
 build:{modulePreload:false,rolldownOptions:{output:{codeSplitting:false}}}
})

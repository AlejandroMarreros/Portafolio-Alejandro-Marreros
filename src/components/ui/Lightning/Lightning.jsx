import { useRef, useEffect } from "react";
import "./Lightning.css";

const Lightning = ({
    hue = 230,
    xOffset = 0,
    speed = 1,
    intensity = 1,
    size = 1
}) => {

    const canvasRef = useRef(null);

    useEffect(() => {

        const canvas = canvasRef.current;
        if (!canvas) return;


        const isMobile = window.innerWidth < 768;


        const resizeCanvas = () => {

            const dpr = Math.min(
                window.devicePixelRatio || 1,
                isMobile ? 1 : 1.25,
                Math.sqrt(900000 / Math.max(1, canvas.clientWidth * canvas.clientHeight))
            );

            canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
            canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));

        };


        resizeCanvas();

        window.addEventListener(
            "resize",
            resizeCanvas
        );


        const gl = canvas.getContext(
            "webgl",
            {
                alpha:true,
                premultipliedAlpha:false,
                antialias:false
            }
        );


        if(!gl){
            window.removeEventListener("resize", resizeCanvas);
            console.error("WebGL no soportado");
            return;
        }


        const vertexShaderSource = `
            attribute vec2 aPosition;

            void main(){
                gl_Position = vec4(aPosition,0.0,1.0);
            }
        `;


        const octave = isMobile ? 4 : 6;


        const fragmentShaderSource = `

            precision mediump float;


            uniform vec2 iResolution;
            uniform float iTime;
            uniform float uHue;
            uniform float uXOffset;
            uniform float uSpeed;
            uniform float uIntensity;
            uniform float uSize;


            #define OCTAVE_COUNT ${octave}


            vec3 hsv2rgb(vec3 c){

                vec3 rgb =
                clamp(
                    abs(
                        mod(c.x*6.0+vec3(0.0,4.0,2.0),6.0)
                        -3.0
                    )-1.0,
                    0.0,
                    1.0
                );

                return c.z *
                mix(
                    vec3(1.0),
                    rgb,
                    c.y
                );
            }



            float hash12(vec2 p){

                vec3 p3 =
                fract(
                    vec3(p.xyx)
                    *.1031
                );

                p3 += dot(
                    p3,
                    p3.yzx+33.33
                );

                return fract(
                    (p3.x+p3.y)*p3.z
                );
            }



            mat2 rotate2d(float a){

                float c=cos(a);
                float s=sin(a);

                return mat2(
                    c,-s,
                    s,c
                );
            }



            float noise(vec2 p){

                vec2 i=floor(p);
                vec2 f=fract(p);


                float a=hash12(i);
                float b=hash12(i+vec2(1.,0.));
                float c=hash12(i+vec2(0.,1.));
                float d=hash12(i+vec2(1.,1.));


                vec2 t=
                smoothstep(
                    0.,
                    1.,
                    f
                );


                return mix(
                    mix(a,b,t.x),
                    mix(c,d,t.x),
                    t.y
                );
            }



            float fbm(vec2 p){

                float value=0.0;
                float amp=.5;


                for(int i=0;i<OCTAVE_COUNT;i++){

                    value += amp * noise(p);

                    p *= rotate2d(.45);

                    p *= 2.0;

                    amp *= .5;
                }


                return value;
            }



            void main(){

                vec2 uv =
                gl_FragCoord.xy /
                iResolution.xy;


                uv =
                uv*2.0-1.0;


                uv.x *=
                iResolution.x /
                iResolution.y;


                uv.x += uXOffset;


                uv +=
                2.0 *
                fbm(
                    uv*uSize+
                    iTime*uSpeed
                )
                -1.0;



                float dist =
                abs(uv.x);



                vec3 color =
                hsv2rgb(
                    vec3(
                        uHue/360.0,
                        .7,
                        .8
                    )
                );


                vec3 finalColor =
                color *
                pow(
                    .07/dist,
                    1.0
                )
                *
                uIntensity;



                float alpha =
                clamp(
                    max(
                        finalColor.r,
                        max(
                            finalColor.g,
                            finalColor.b
                        )
                    ),
                    0.0,
                    1.0
                );


                gl_FragColor =
                vec4(
                    finalColor,
                    alpha
                );

            }

        `;



        const compileShader = (
            source,
            type
        )=>{

            const shader =
            gl.createShader(type);


            gl.shaderSource(
                shader,
                source
            );


            gl.compileShader(shader);


            if(!gl.getShaderParameter(
                shader,
                gl.COMPILE_STATUS
            )){

                console.error(
                    gl.getShaderInfoLog(shader)
                );

                return null;
            }


            return shader;
        };



        const vertexShader =
        compileShader(
            vertexShaderSource,
            gl.VERTEX_SHADER
        );


        const fragmentShader =
        compileShader(
            fragmentShaderSource,
            gl.FRAGMENT_SHADER
        );



        if(!vertexShader || !fragmentShader)
            return;



        const program =
        gl.createProgram();


        gl.attachShader(
            program,
            vertexShader
        );


        gl.attachShader(
            program,
            fragmentShader
        );


        gl.linkProgram(program);


        gl.useProgram(program);



        const vertices =
        new Float32Array([
            -1,-1,
             1,-1,
            -1, 1,

            -1, 1,
             1,-1,
             1, 1
        ]);



        const buffer =
        gl.createBuffer();


        gl.bindBuffer(
            gl.ARRAY_BUFFER,
            buffer
        );


        gl.bufferData(
            gl.ARRAY_BUFFER,
            vertices,
            gl.STATIC_DRAW
        );



        const position =
        gl.getAttribLocation(
            program,
            "aPosition"
        );


        gl.enableVertexAttribArray(position);


        gl.vertexAttribPointer(
            position,
            2,
            gl.FLOAT,
            false,
            0,
            0
        );



        const uniforms = {

            resolution:
            gl.getUniformLocation(
                program,
                "iResolution"
            ),

            time:
            gl.getUniformLocation(
                program,
                "iTime"
            ),

            hue:
            gl.getUniformLocation(
                program,
                "uHue"
            ),

            offset:
            gl.getUniformLocation(
                program,
                "uXOffset"
            ),

            speed:
            gl.getUniformLocation(
                program,
                "uSpeed"
            ),

            intensity:
            gl.getUniformLocation(
                program,
                "uIntensity"
            ),

            size:
            gl.getUniformLocation(
                program,
                "uSize"
            )

        };



        let animationId;
        let lastFrame = 0;


        const fps =
        isMobile ? 30 : 45;



        const render = (time)=>{


            if (!gl.isContextLost() && !document.hidden &&
                time-lastFrame >
                1000/fps
            ){

                lastFrame=time;


                gl.viewport(
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );


                gl.uniform2f(
                    uniforms.resolution,
                    canvas.width,
                    canvas.height
                );


                gl.uniform1f(
                    uniforms.time,
                    time/1000
                );


                gl.uniform1f(
                    uniforms.hue,
                    hue
                );


                gl.uniform1f(
                    uniforms.offset,
                    xOffset
                );


                gl.uniform1f(
                    uniforms.speed,
                    speed
                );


                gl.uniform1f(
                    uniforms.intensity,
                    intensity
                );


                gl.uniform1f(
                    uniforms.size,
                    size
                );


                gl.drawArrays(
                    gl.TRIANGLES,
                    0,
                    6
                );

            }


            animationId =
            requestAnimationFrame(render);

        };


        animationId =
        requestAnimationFrame(render);



        return ()=>{

            cancelAnimationFrame(
                animationId
            );


            window.removeEventListener(
                "resize",
                resizeCanvas
            );


            gl.deleteProgram(
                program
            );

        };


    },[
        hue,
        xOffset,
        speed,
        intensity,
        size
    ]);



    return (
        <canvas
            ref={canvasRef}
            className="lightning-container"
        />
    );
};


export default Lightning;
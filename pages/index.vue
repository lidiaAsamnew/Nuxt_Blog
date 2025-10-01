<template>
  <main>
    <PageHeader>
      <div class="container flex">
        <div class="w-[200px] h-[200px] relative mr-5 overflow-hidden shadow-md rounded border border-red-500">
          <img src="assets/images/chocolate.jpg" class="w-full h-full absolute object-cover"/> 
        </div>
        <div>
          <h1 class="text-4xl font-bold mb-2"> Lidia's Asam</h1>
          <p class="mb-3">
            I build SpaceX, acquired Tesla, Twitter. <br /> 
            In my free time i sh*t post on twitter.
          </p>
          <a class="btn bg-sky-500 text-sky-50 py-2 px-4 rounded inline-block hover:bg-sky-600 duration-200" href="http://twitter.com/elonmusk">lets's connect</a>
        </div>
      </div>
    </PageHeader>
    <!--blog grid start-->
    <section class="container py-16">
      <div class="grid sm:grid-cols-3 gap-5">
       <BlogCard
        v-for="i in 9" 
        :key="i"
        title="Lidia's Blog"
        excerpt="This is a sample excerpt for the blog post. This is just a demo text."
        image="assets/images/chocolate.jpg"
        slug="lidia-asam"
        />  
      </div>
    </section>
     <!--blog grid ends-->
  </main>
</template>

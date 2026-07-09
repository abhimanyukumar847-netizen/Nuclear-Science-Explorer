export interface Topic {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  icon: string;
}

export const topics: Topic[] = [
  {
    id: 'nuclear-power-plants',
    title: 'Nuclear Power Plants',
    description: 'How nuclear power plants generate electricity safely and efficiently',
    category: 'Power Generation',
    icon: '⚡',
    content: `Nuclear power plants are facilities that generate electricity through controlled nuclear fission reactions. They are among the most efficient and reliable sources of baseload electricity in the world.

**Key Components:**
- Reactor core: Contains the nuclear fuel and control rods
- Cooling system: Removes heat from the reactor
- Steam generators: Convert heat to steam
- Turbines: Convert steam energy to mechanical energy
- Generators: Convert mechanical energy to electricity
- Containment building: Safety structure housing the reactor

**How They Work:**
Nuclear power plants use the heat from fission to boil water into steam. This steam drives turbines connected to generators that produce electricity. The process is remarkably similar to fossil fuel plants, except the heat source is nuclear fission instead of burning coal or gas.

**Safety Systems:**
Modern nuclear plants have multiple redundant safety systems including backup cooling, automatic shutdown mechanisms, and thick concrete containment structures designed to withstand extreme events.`
  },
  {
    id: 'nuclear-reactors',
    title: 'Nuclear Reactors',
    description: 'Different types of reactors and their unique characteristics',
    category: 'Reactors',
    icon: '🔬',
    content: `Nuclear reactors are devices that initiate and control sustained nuclear chain reactions. There are many different reactor designs, each with unique advantages.

**Main Reactor Types:**

**Pressurized Water Reactors (PWR):**
- Most common type worldwide
- Water under high pressure prevents boiling
- Heat transferred via steam generators
- Two separate water loops for safety

**Boiling Water Reactors (BWR):**
- Water boils directly in the reactor core
- Simpler design than PWR
- Single water loop

**CANDU Reactors:**
- Uses heavy water as moderator
- Can use natural uranium fuel
- Refueling during operation

**Fast Breeder Reactors:**
- No moderator needed
- Can create more fuel than consumed
- Uses liquid sodium coolant

**Small Modular Reactors (SMR):**
- Compact, factory-built designs
- Enhanced safety features
- Scalable power output

Each reactor type represents different engineering solutions to the challenge of safely harnessing nuclear energy.`
  },
  {
    id: 'radioactive-elements',
    title: 'Radioactive Elements',
    description: 'Understanding radioactive materials and isotopes used in nuclear applications',
    category: 'Materials',
    icon: '☢️',
    content: `Radioactive elements are unstable atoms that release energy through radiation as they decay into more stable forms. Understanding these materials is fundamental to nuclear science.

**Common Nuclear Fuels:**

**Uranium-235:**
- Only 0.7% of natural uranium
- Fissile isotope used in most reactors
- Can sustain chain reactions
- Half-life: 704 million years

**Uranium-238:**
- 99.3% of natural uranium
- Not directly fissile
- Can be converted to Plutonium-239
- Half-life: 4.5 billion years

**Plutonium-239:**
- Created in reactors from U-238
- Highly fissile
- Used in some reactors and weapons
- Half-life: 24,000 years

**Thorium-232:**
- Abundant alternative fuel
- Converts to fissile U-233
- Less long-lived waste
- Half-life: 14 billion years

**Radioactive Decay:**
Radioactive elements decay through alpha, beta, or gamma radiation. The rate of decay is measured in half-lives - the time it takes for half of a sample to decay. This predictable decay allows us to calculate radiation levels and plan for waste management.`
  },
  {
    id: 'nuclear-fission',
    title: 'Nuclear Fission',
    description: 'The splitting of atoms and chain reactions',
    category: 'Physics',
    icon: '💥',
    content: `Nuclear fission is the process of splitting heavy atomic nuclei into lighter fragments, releasing enormous amounts of energy in the process.

**The Fission Process:**
When a neutron strikes a heavy nucleus like Uranium-235, the nucleus becomes unstable and splits into two or more lighter nuclei (fission fragments), releasing:
- 2-3 additional neutrons
- Tremendous kinetic energy (heat)
- Gamma radiation
- Beta particles

**Chain Reactions:**
The neutrons released can trigger additional fissions, creating a self-sustaining chain reaction. This is the principle behind both nuclear reactors and weapons.

**Critical Mass:**
For a chain reaction to be self-sustaining, there must be enough fissile material in the right configuration. This minimum amount is called the critical mass.

**Energy Release:**
Fission of one U-235 atom releases about 200 MeV of energy. While this seems small, when trillions of atoms fission per second, the total energy is enormous. One kilogram of U-235 can produce as much energy as 3 million kilograms of coal.

**Control:**
In reactors, control rods absorb neutrons to regulate the reaction rate, preventing it from accelerating out of control. This allows for safe, controlled energy production.`
  },
  {
    id: 'energy-generation',
    title: 'Energy Generation Process',
    description: 'Step-by-step breakdown of nuclear energy conversion',
    category: 'Power Generation',
    icon: '🔋',
    content: `The journey from nuclear fission to electricity involves several carefully orchestrated steps.

**Step 1: Fission Reaction**
Nuclear fuel rods containing enriched uranium undergo controlled fission in the reactor core. The fission process releases heat energy.

**Step 2: Heat Transfer**
Water or another coolant circulates through the reactor core, absorbing the tremendous heat generated by fission. In PWRs, this water is kept under high pressure to prevent boiling.

**Step 3: Steam Generation**
The hot coolant transfers its heat to water in steam generators (or boils directly in BWRs), creating high-pressure steam.

**Step 4: Turbine Rotation**
The steam rushes through turbine blades, causing the turbine shaft to spin at high speed (typically 1,800 or 3,600 RPM).

**Step 5: Electricity Generation**
The spinning turbine shaft drives a generator, which uses electromagnetic induction to convert mechanical energy into electrical energy.

**Step 6: Cooling and Condensation**
After passing through the turbine, the steam is cooled and condensed back into water using a condenser. This water is then pumped back to the steam generators, completing the cycle.

**Step 7: Transmission**
The generated electricity is stepped up to high voltage by transformers and sent out to the electrical grid for distribution.

**Efficiency:**
Nuclear plants achieve about 33-37% thermal efficiency, converting roughly one-third of the heat energy into electricity. The remaining heat is dissipated into the environment via cooling towers or bodies of water.`
  },
  {
    id: 'reactor-operation',
    title: 'How Nuclear Reactors Work',
    description: 'Detailed look at reactor components and their functions',
    category: 'Reactors',
    icon: '⚙️',
    content: `Nuclear reactors are complex systems with many interconnected components working together to safely produce energy.

**Core Components:**

**Fuel Assemblies:**
- Bundles of fuel rods containing uranium pellets
- Arranged in geometric patterns for optimal neutron flux
- Replaced periodically as fuel depletes

**Control Rods:**
- Made of neutron-absorbing materials (boron, cadmium)
- Inserted or withdrawn to control reaction rate
- Emergency shutdown by rapid insertion (SCRAM)

**Moderator:**
- Slows down fast neutrons to thermal speeds
- Makes fission more likely to occur
- Usually water or graphite

**Coolant:**
- Removes heat from the reactor core
- Prevents fuel from melting
- Often also serves as moderator

**Reactor Vessel:**
- Thick steel pressure vessel containing the core
- Designed to withstand extreme pressures and temperatures
- Multiple layers of protection

**Containment:**
- Reinforced concrete and steel structure
- Last barrier preventing radiation release
- Built to withstand aircraft impacts and earthquakes

**Operation Cycle:**
A typical reactor operates continuously for 18-24 months between refueling outages. During operation, operators carefully monitor hundreds of parameters and can adjust power output by moving control rods. The reactor can be shut down in seconds if needed.

**Safety Philosophy:**
Nuclear reactors use defense-in-depth: multiple independent safety systems ensure that even if several things go wrong simultaneously, the public remains protected.`
  },
  {
    id: 'atomic-bombs',
    title: 'How Atomic Bombs Work',
    description: 'Understanding the science behind nuclear weapons',
    category: 'Weapons',
    icon: '💣',
    content: `Atomic bombs use uncontrolled nuclear chain reactions to release devastating amounts of energy in a fraction of a second. Understanding their mechanics helps appreciate both their danger and the importance of nuclear non-proliferation.

**Basic Principles:**

**Fission Bombs (Atomic Bombs):**
Unlike reactors that maintain controlled chain reactions, bombs achieve supercritical conditions where the reaction accelerates exponentially.

**Gun-Type Design:**
- Simplest design, used in "Little Boy"
- One piece of uranium fired into another
- Creates critical mass upon impact
- Only works with highly enriched U-235
- Inefficient but reliable

**Implosion Design:**
- Used in modern weapons and "Fat Man"
- Conventional explosives compress plutonium sphere
- Compression increases density to critical mass
- More efficient and compact
- Requires precise timing

**The Chain Reaction:**
Once critical mass is achieved, each generation of fissions happens faster than the last. In a bomb, this occurs in microseconds:
- Generation 1: 1 fission
- Generation 2: 2-3 fissions
- Generation 80: Complete detonation
- Total time: Less than 1 microsecond

**Energy Release:**
A 15-kiloton bomb (like Hiroshima) releases energy equivalent to 15,000 tons of TNT. This energy manifests as:
- Blast wave (50% of energy)
- Thermal radiation (35%)
- Nuclear radiation (15%)

**Modern Weapons:**
Thermonuclear bombs (H-bombs) use fission to trigger fusion reactions, achieving yields thousands of times larger than early atomic bombs.

**Prevention:**
International treaties and inspection regimes work to prevent the spread of nuclear weapons technology and materials.`
  },
  {
    id: 'radioactive-edibles',
    title: 'Radioactive Edibles',
    description: 'Naturally occurring radioactive elements in everyday foods',
    category: 'Natural Radiation',
    icon: '🍌',
    content: `Many common foods contain naturally occurring radioactive isotopes. While this might sound alarming, the radiation levels are extremely low and pose no health risk. Understanding natural radioactivity in food helps put nuclear radiation in perspective.

**Why Foods Are Radioactive:**
All living organisms contain trace amounts of radioactive elements absorbed from soil, water, and air. The most common radioactive isotopes in food are Potassium-40, Carbon-14, and traces of Radium and Uranium from the environment.

**Common Radioactive Foods:**

**Bananas:**
- Contains Potassium-40 (K-40)
- About 450 mg of potassium per banana
- Approximately 15 Becquerels of radiation
- "Banana Equivalent Dose" used as radiation comparison
- Completely safe to eat

**Brazil Nuts:**
- Highest naturally radioactive food
- Contains Radium-226 and Radium-228
- Up to 6,600 Becquerels per kilogram
- Radium absorbed from soil by deep root systems
- Still safe in normal consumption amounts

**Potatoes:**
- Contains Potassium-40
- About 3,400 Becquerels per kilogram
- Higher potassium content than bananas
- Root vegetables absorb more from soil

**Carrots:**
- Contains Potassium-40
- Approximately 3,000 Becquerels per kilogram
- All root vegetables have similar levels
- Natural part of healthy diet

**Kidney Beans:**
- Rich in Potassium-40
- About 4,600 Becquerels per kilogram
- Legumes generally higher in potassium
- Excellent protein source despite radiation

**Lima Beans:**
- Contains Potassium-40
- Around 4,640 Becquerels per kilogram
- Similar to kidney beans
- Safe and nutritious

**Red Meat:**
- Contains Potassium-40
- About 3,000 Becquerels per kilogram
- Animals accumulate K-40 from their diet
- Normal part of food chain

**Beer:**
- Contains Potassium-40 and Carbon-14
- Approximately 390 Becquerels per liter
- Grains and hops contribute radioactivity
- Water source also factors in

**Tap Water:**
- Contains trace Uranium and Radium
- Varies by geographic location
- Typically 0.17 Becquerels per liter
- Heavily regulated for safety

**Spinach:**
- Contains Potassium-40
- About 2,574 Becquerels per kilogram
- Leafy greens absorb from soil
- Rich in nutrients outweigh minimal radiation

**Avocados:**
- Contains Potassium-40
- Approximately 2,500 Becquerels per kilogram
- High potassium content
- Healthy fat source

**Coffee:**
- Contains Potassium-40
- About 1,000 Becquerels per kilogram
- Both beans and brewed coffee
- Carbon-14 also present

**Mushrooms:**
- Can concentrate radioactive elements
- Varies widely by species and location
- Some species accumulate Cesium-137
- Wild mushrooms higher than cultivated

**Salt Substitutes:**
- Made from potassium chloride
- Very high in K-40
- Can exceed 15,000 Becquerels per kilogram
- Intentionally potassium-rich

**Understanding the Risk:**
The human body itself is naturally radioactive, containing about 7,000 Becquerels from Potassium-40 and Carbon-14. A chest X-ray exposes you to about 100,000 Becquerels of radiation. The radiation from food is insignificant compared to natural background radiation we're constantly exposed to from space, rocks, and air.

**Radiation Perspective:**
You would need to eat about 10 million bananas at once to receive a fatal dose of radiation. The radioactivity in food is a natural phenomenon that has existed since life began on Earth and poses no health concern in normal dietary amounts.`
  }
];

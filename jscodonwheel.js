function Codonwheel() {
    var aa_display_info = {
        H: [{'Side chain':'Imidazole'}, {'Charge':'Positive'}, {'Hydropathy':'Moderate'}],
        Q: [{ 'Side chain': 'Amide'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Hydrophilic'} ],
        P: [{ 'Side chain': 'Cyclic imido group'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Hydrophobic' }],
        R: [{ 'Side chain': 'Basic'}, {'Charge': 'Positive'}, {'Hydropathy': 'Hydrophilic' }],
        L: [{ 'Side chain': 'Aliphatic' }, {'Charge': 'Neutral'}, {'Hydropathy': 'Hydrophobic' }],
        D: [{ 'Side chain': 'Acidic'}, {'Charge': 'Negative'}, {'Hydropathy': 'Hydrophilic' }],
        E: [{ 'Side chain': 'Acidic'}, {'Charge': 'Negative'}, {'Hydropathy': 'Hydrophilic' }],
        A: [{ 'Side chain': 'Aliphatic'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Hydrophobic' }],
        G: [{ 'Side chain': 'Simple'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Hydrophobic' }],
        V: [{ 'Side chain': 'Aliphatic'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Hydrophobic' }],
        Y: [{ 'Side chain': 'Aromatic'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Hydrophobic' }],
        '*': [{'Stop codon':'Terminates translation'}],
        S: [{ 'Side chain': 'Hydroxyl'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Hydrophilic' }],
        C: [{ 'Side chain': 'Sulfahydryl'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Moderate' }],
        W: [{ 'Side chain': 'Aromatic'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Hydrophobic' }],
        F: [{ 'Side chain': 'Aromatic'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Hydrophobic' }],
        N: [{ 'Side chain': 'Amide'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Hydrophilic' }],
        K: [{ 'Side chain': 'Basic'}, {'Charge': 'Positive'}, {'Hydropathy': 'Hydrophilic' }],
        T: [{ 'Side chain': 'Hydroxyl'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Hydrophilic' }],
        I: [{ 'Side chain': 'Aliphatic'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Hydrophobic' }],
        M: [{ 'Side chain': 'Sulfahydryl'}, {'Charge': 'Neutral'}, {'Hydropathy': 'Moderate' }]
    };
    var aa = [
      { full: 'Histidine', abbr: 'His', letter: 'H', count: 2, b1: 'C', b2: 'A', b3: 'TC',display_info:aa_display_info['H'] },
      { full: 'Glutamine', abbr: 'Gln', letter: 'Q', count: 2, b1: 'C', b2: 'A', b3: 'AG', display_info: aa_display_info['Q'] },
      { full: 'Proline', abbr: 'Pro', letter: 'P', count: 4, b1: 'C', b2: 'C', b3: 'ACTG', display_info: aa_display_info['P'] },
      { full: 'Arginine', abbr: 'Arg', letter: 'R', count: 4, b1: 'C', b2: 'G', b3: 'ACTG', display_info: aa_display_info['R'] },
      { full: 'Leucine', abbr: 'Leu', letter: 'L', count: 4, b1: 'C', b2: 'T', b3: 'ACTG', display_info: aa_display_info['L'] },

      { full: 'Aspartic acid', abbr: 'Asp', letter: 'D', count: 2, b1: 'G', b2: 'A', b3: 'TC', display_info: aa_display_info['D'] },
      { full: 'Glutamic acid', abbr: 'Glu', letter: 'E', count: 2, b1: 'G', b2: 'A', b3: 'AG', display_info: aa_display_info['E'] },
      { full: 'Alanine', abbr: 'Ala', letter: 'A', count: 4, b1: 'G', b2: 'C', b3: 'ACTG', display_info: aa_display_info['A'] },
      { full: 'Glycine', abbr: 'Gly', letter: 'G', count: 4, b1: 'G', b2: 'G', b3: 'ACTG', display_info: aa_display_info['G'] },
      { full: 'Valine', abbr: 'Val', letter: 'V', count: 4, b1: 'G', b2: 'T', b3: 'ACTG', display_info: aa_display_info['V'] },

      { full: 'Tyrosine', abbr: 'Tyr', letter: 'Y', count: 2, b1: 'T', b2: 'A', b3: 'TC', display_info: aa_display_info['Y'] },
      { full: 'Stop', abbr: 'STP', letter: '*', count: 2, b1: 'T', b2: 'A', b3: 'AG', display_info: aa_display_info['*'] },
      { full: 'Serine', abbr: 'Ser', letter: 'S', count: 4, b1: 'T', b2: 'C', b3: 'ACTG', display_info: aa_display_info['S'] },
      { full: 'Cystine', abbr: 'Cys', letter: 'C', count: 2, b1: 'T', b2: 'G', b3: 'TC', display_info: aa_display_info['C'] },
      { full: 'Stop', abbr: 'STP', letter: '*', count: 1, b1: 'T', b2: 'G', b3: 'A', display_info: aa_display_info['*'] },
      { full: 'Tryptophan', abbr: 'Trp', letter: 'W', count: 1, b1: 'T', b2: 'G', b3: 'G', display_info: aa_display_info['W'] },
      { full: 'Phenylalanine', abbr: 'Phe', letter: 'F', count: 2, b1: 'T', b2: 'T', b3: 'CT', display_info: aa_display_info['F'] },
      { full: 'Leucine', abbr: 'Leu', letter: 'L', count: 2, b1: 'T', b2: 'T', b3: 'AG', display_info:aa_display_info['L'] },

      { full: 'Asparagine', abbr: 'Asn', letter: 'N', count: 2, b1: 'A', b2: 'A', b3: 'TC', display_info: aa_display_info['N'] },
      { full: 'Lysine', abbr: 'Lys', letter: 'K', count: 2, b1: 'A', b2: 'A', b3: 'AG', display_info: aa_display_info['K'] },
      { full: 'Threonine', abbr: 'Thr', letter: 'T', count: 4, b1: 'A', b2: 'C', b3: 'ACTG', display_info: aa_display_info['T'] },
      { full: 'Serine', abbr: 'Ser', letter: 'S', count: 2, b1: 'A', b2: 'G', b3: 'CT', display_info: aa_display_info['S'] },
      { full: 'Arginine', abbr: 'Arg', letter: 'R', count: 2, b1: 'A', b2: 'G', b3: 'AG', display_info: aa_display_info['R'] },
      { full: 'Isoleucine', abbr: 'Ile', letter: 'I', count: 3, b1: 'A', b2: 'T', b3: 'ACT', display_info: aa_display_info['I'] },
      { full: 'Methionine', abbr: 'Met', letter: 'M', count: 1, b1: 'A', b2: 'T', b3: 'G', display_info: aa_display_info['M'] },
    ];

    this.init = function (options) {
        var default_options={
            target: '',
            colors: {
                background:'white',
                wildtype: 'rgb(210,255,200)',
                mutant: 'rgb(255,200,210)',
            },
            biophysical_data:aa_display_info,
        };
        options = $.extend(true, {}, default_options, options);

        if (options.target && $(options.target).length ==1 ) {
            var target = $(options.target);
        }
        else {
            var target = $('<div>', { class: 'codonwheel' }).hide().appendTo('body');
        }
        
        var codon1 = '', codon2 = '';
        var wildtype_struct=false, mutant_struct=false;

        var aainfo = $('<div>', { id: 'aainfo' }).appendTo(target).css({
            'max-width': '900px',
            'margin': '0 auto 18px',
            'font-family': 'Arial, sans-serif'
        });
        $('<div>').appendTo(aainfo).css({ 'padding': '4px 2px 14px' })
            .append($('<h3>').text('Compare amino acids').css({
                'font-size': '22px', 'font-weight': '700', 'margin': '0 0 5px', 'color': '#172033'
            }))
            .append($('<p>').text('Enter a DNA codon or amino acid to see its properties and highlight it on the wheel.')
                .css({ 'margin': 0, 'color': '#64748b', 'font-size': '14px' }));

        var aawildtype = $('<div>', { class: 'aainfo amino-acid-card wildtype-card' }).appendTo(aainfo);
        var aamutant = $('<div>', { class: 'aainfo amino-acid-card mutant-card' }).appendTo(aainfo);
        $('<label>').text('Wildtype').appendTo(aawildtype).css({
            'display': 'block', 'font-size': '13px', 'font-weight': '700',
            'color': '#334155', 'margin': '0 0 7px'
        });
        $('<label>').text('Mutant').appendTo(aamutant).css({
            'display': 'block', 'font-size': '13px', 'font-weight': '700',
            'color': '#334155', 'margin': '0 0 7px'
        });
        var wildtype = $('<input>', {
            placeholder: 'e.g. ATG, Met, or M',
            class: 'input-nucleotides',
            'aria-label': 'Wildtype codon or amino acid',
            autocomplete: 'off',
            spellcheck: 'false'
        }).css('background-color', options.colors.wildtype).appendTo(aawildtype);
        var mutant = $('<input>', {
            placeholder: 'e.g. GCT, Ala, or A',
            class: 'input-nucleotides',
            'aria-label': 'Mutant codon or amino acid',
            autocomplete: 'off',
            spellcheck: 'false'
        }).css('background-color', options.colors.mutant).appendTo(aamutant);
        $('<small>').text('Use a 3-letter DNA codon, amino acid name, abbreviation, or 1-letter code.')
            .appendTo(aainfo).css({
                'display': 'block', 'color': '#64748b', 'font-size': '12px',
                'padding': '10px 2px 0', 'line-height': '1.5'
            });
        $('.amino-acid-card').css({
            position: 'relative',
            'box-sizing': 'border-box',
            width: 'calc(50% - 8px)',
            display: 'inline-block',
            'vertical-align': 'top',
            padding: '14px',
            margin: '0 4px',
            'border': '1px solid #e2e8f0',
            'border-radius': '12px',
            'background': '#f8fafc'
        });
        $('.input-nucleotides').css({
            'font-family': 'Arial, sans-serif',
            'font-size': '15px',
            width: '100%',
            height: '42px',
            'box-sizing': 'border-box',
            'border-radius': '8px',
            'border': '1px solid #cbd5e1',
            'box-shadow': 'none'
        }).addClass('form-control')
        .on('input change paste', function () {
            codon1 = wildtype.val();
            codon2 = mutant.val();
            redraw();
        });

        var aawildtypecontainer = $('<div>').appendTo(aawildtype).css({ position: 'relative' });
        var aamutantcontainer = $('<div>').appendTo(aamutant).css({ position: 'relative' });
        $('<div>').appendTo(aawildtypecontainer).css({ height: '200px', position: 'relative' });
        $('<div>').appendTo(aamutantcontainer).css({ height: '200px', position: 'relative' });
        var aawildtypeinfo = $('<div>').appendTo(aawildtypecontainer).css({
            height: '0px', width: '100%', top: 0, position: 'absolute', overflow: 'hidden',
            'border': '1px solid #cbd5e1', 'border-top': 'none',
            'border-radius': '0 0 10px 10px', 'background': '#ffffff',
            'box-sizing': 'border-box'
        });
        var aamutantinfo = $('<div>').appendTo(aamutantcontainer).css({
            height: '0px', width: '100%', top: 0, position: 'absolute', overflow: 'hidden',
            'border': '1px solid #cbd5e1', 'border-top': 'none',
            'border-radius': '0 0 10px 10px', 'background': '#ffffff',
            'box-sizing': 'border-box'
        });
        var aawildtypeheader=$('<div>').appendTo(aawildtypeinfo);
        var aamutantheader=$('<div>').appendTo(aamutantinfo);
        var aawildtypebody=$('<div>').appendTo(aawildtypeinfo).css({position:'relative'});
        var aamutantbody=$('<div>').appendTo(aamutantinfo).css({position:'relative'});
        d3.select(aawildtypebody[0]).append('div').append('svg').attr('id', 'svg-wildtype').attr('width', '100%')
            .attr('height','200px').attr('preserveAspectRatio','xMinYMin').attr('viewBox',"0,0,110,200");
        d3.select(aamutantbody[0]).append('div').append('svg').attr('id', 'svg-mutant').attr('width', '100%')
            .attr('height', '200px').attr('preserveAspectRatio','xMinYMin').attr('viewBox',"0,0,110,200");
        aawildtype.find('svg').parent().css({position:'absolute','right':'0','top':'5px','width':'30%'});
        aamutant.find('svg').parent().css({ position: 'absolute', 'left': '0', 'top': '5px' ,'width':'30%'});
        var aawildtypetext = $('<div>').appendTo(aawildtypebody).css({ position:'absolute',width: '100%', 'box-sizing': 'border-box', 'padding-right': '30%','text-align':'right' });
        var aamutanttext = $('<div>').appendTo(aamutantbody).css({ position:'absolute',width: '100%', 'box-sizing': 'border-box', 'padding-left': '30%','text-align': 'left' });

        $.each(aa, function (i, e) {
            var u = d3.select('#svg-wildtype').append('use').attr('opacity',0).attr('xlink:href', '#aa-' + e.letter.toLowerCase());
            //console.log('svg loaded for ' + aa_id1);
            e.svgwildtype = u;
            var bb = u.node().getBoundingClientRect();
            var c = aawildtype.find('svg');
            var o = c.offset();
            u.attr('transform', 'translate(' + (o.left + -bb.left) + ',' + (o.top - bb.top) + ')');
            
            u = d3.select('#svg-mutant').append('use').attr('opacity',0).attr('xlink:href', '#aa-' + e.letter.toLowerCase());
                //console.log('svg loaded for ' + aa_id1);
                e.svgmutant = u;
                var bb = u.node().getBoundingClientRect();
                var c = aamutant.find('svg');
                var o = c.offset();
                u.attr('transform', 'translate(' + (o.left - bb.left) + ',' + (o.top - bb.top) + ')');
            
        });
       
        var r1 = 100,
            r2 = 180,
            r3 = 210,
            r4 = 310,
            r5 = 330;

        var pie = d3.pie()
          .value(function (d) { return d.count; })
          .sort(null);


        $('<div>', { id: 'codonwheel' }).prependTo(target).css({ 'width': '100%' });
        var svg = d3.select('#codonwheel')
          .append('svg')
          .attr('id','codonwheel')
          .attr('width', '100%')
          .attr('preserve-aspect-ratio', 'xMinyMinMeet')
          .attr('viewBox','0 0 750 750')
          .append('g')
          .attr('transform', 'translate(375,375)');
        $('#codonwheel').css('margin', '0 auto;');
        var A = { label: 'A', count: 1, b1: 'A', b2: 'ACTG', b3: 'ACTG' },
            T = { label: 'T', count: 1, b1: 'T', b2: 'ACTG', b3: 'ACTG' },
            G = { label: 'G', count: 1, b1: 'G', b2: 'ACTG', b3: 'ACTG' },
            C = { label: 'C', count: 1, b1: 'C', b2: 'ACTG', b3: 'ACTG' };

        var b1 = [C, G, T, A];
        var b2_order = [A, C, G, T];
        var b2 = [];
        (function () {
            for (var i = 0; i < 16; ++i) {
                var base = clone(b2_order[i % 4]);
                base.b2 = base.b1;
                base.b1 = b1[Math.floor(i / 4)].b1;
                b2 = b2.concat(base);
            }
        })();
        var b3_order = [T, C, A, G];
        var b3 = [];
        (function () {
            for (var i = 0; i < 64; ++i) {
                var base = clone(b3_order[i % 4]);
                base.b3 = base.b1;
                var prev = b2[Math.floor(i / 4)];
                base.b2 = prev.b2;
                base.b1 = prev.b1;
                b3 = b3.concat(base);
            }
        })();

        var a1 = d3.arc().innerRadius(0).outerRadius(r1);

        function find_aa(input) {
            input = input.toLowerCase();
            if (input.length == 0 || input.length == 2) {
                return false;
            }
            else if (input.length == 1) {
                var g = $.grep(aa, function (e) { return e.letter.toLowerCase() == input; });
                if (g.length > 0) return g[0];
            }
            else if(input.length ==3){
                var c = input.toUpperCase().split('');
                var g = $.grep(aa, function (e) {
                    return e.abbr.toLowerCase()==input || ( f(e.b1, c[0]) && f(e.b2, c[1]) && f(e.b3, c[2]) );
                });
                if (g.length > 0) return g[0];
            }
            else {
                var g = $.grep(aa, function (e) { return e.full.toLowerCase() == input; });
                if (g.length > 0) return g[0];
            }
            return false;
        }
        function color(item) {
            var c = options.colors.background;
            var d = item.data;
            var in_c1=false,in_c2=false;
            
            if(wildtype_struct){
                if(is_codon(codon1)){
                    var c1 = codon1.toUpperCase().split('');
                    var in_c1 = f(d.b1, c1[0]) && f(d.b2, c1[1]) && f(d.b3, c1[2]);
                }
                else{
                    in_c1 = d.letter==wildtype_struct.letter;
                }
            }
            if(mutant_struct){
                if(is_codon(codon2)){
                    var c2 = codon2.toUpperCase().split('');
                    var in_c2 = f(d.b1, c2[0]) && f(d.b2, c2[1]) && f(d.b3, c2[2]);
                }
                else{
                    in_c2 = d.letter==mutant_struct.letter;
                }
            }
            
            if (in_c1) c = options.colors.wildtype;
            else if (in_c2) c = options.colors.mutant;
            return c;
        }
        function f(s, c) {
            return s.indexOf(c) > -1;
        }
        function is_codon(input) {
            if (input.length != 3) return false;
            var invalid = /[^ctga]/i.test(input);
            return invalid==false;
        }
        svg.append('g')
          .selectAll('path')
          .data(pie(b1))
          .enter()
          .append('path')
          .attr('d', a1)
          .attr('stroke', 'black')
          .attr('fill', function (d) {
              return color(d);
          });

        svg.append('g')
          .selectAll('.label')
          .data(pie(b1))
          .enter()
          .append('text')
          .attr('class', 'label')
          .style('font-size', '50px')
          .text(function (d) {
              return d.data.label;
          })
          .attr('transform', function (d) {
              var c = a1.centroid(d);
              return 'translate(' + c + ')';
          })
          .attr('text-anchor', 'middle')
          .attr('alignment-baseline', 'middle');



        var a2 = d3.arc().innerRadius(r1).outerRadius(r2);

        svg.append('g')
          .selectAll('path')
          .data(pie(b2))
          .enter()
          .append('path')
          .attr('d', a2)
          .attr('stroke', 'black')
          .attr('fill', function (d) { return color(d); });

        svg.append('g')
          .selectAll('.label')
          .data(pie(b2))
          .enter()
          .append('text')
          .attr('class', 'label')
          .style('font-size', '30px')
          .text(function (d) {
              return d.data.label;
          })
          .attr('transform', function (d) {
              var c = a2.centroid(d);
              return 'translate(' + c + ')';
          })
          .attr('text-anchor', 'middle')
          .attr('alignment-baseline', 'middle');




        var a3 = d3.arc().innerRadius(r2).outerRadius(r3);

        svg.append('g')
          .selectAll('path')
          .data(pie(b3))
          .enter()
          .append('path')
          .attr('d', a3)
          .attr('stroke-opacity', 0)
          .attr('fill', function (d) { return color(d); });

        svg.append('g')
          .selectAll('.label')
          .data(pie(b3))
          .enter()
          .append('text')
          .attr('class', 'label')
          .text(function (d) {
              return d.data.label;
          })
          .attr('transform', function (d) {
              var c = a3.centroid(d);
              return 'translate(' + c + ')';
          })
          .attr('text-anchor', 'middle')
          .attr('alignment-baseline', 'middle');


        var a4 = d3.arc().innerRadius(r3).outerRadius(r4);
        var a4_over = d3.arc().innerRadius(r2).outerRadius(r4);

        svg.append('g')
          .selectAll('path')
          .data(pie(aa))
          .enter()
          .append('path')
          .attr('class','clickable')
          .attr('d', a4)
          .attr('stroke', 'black')
          .attr('fill', function (d) { return color(d); })
          .on('click', clickhandler);

        svg.append('g')
          .selectAll('path')
          .data(pie(aa))
          .enter()
          .append('path')
            .attr('class', 'nofill clickable')
          .attr('d', a4_over)
          .attr('stroke', 'black')
          .attr('fill', 'none')
          .on('click', clickhandler);

        svg.append('g')
          .selectAll('.label')
          .data(pie(aa))
          .enter()
          .append('text')
          .attr('class', 'label clickable')
          .style('font-size', '1em')
          .text(function (d) {
              return d.data.full;
          })
          .attr('transform', function (d) {
              var c = a4.centroid(d);
              var angle = 90 + (d.startAngle + d.endAngle) / 2 * 180 / 3.14;
              if (angle > 90 && angle < 270) angle = angle - 180;
              return 'translate(' + c + ') rotate(' + (angle) + ')';
          })
          .attr('text-anchor', 'middle')
          .attr('alignment-baseline', 'middle')
          .on('click', clickhandler);

        var a5 = d3.arc().innerRadius(r4).outerRadius(r5);
        svg.append('g')
          .selectAll('path')
          .data(pie(aa))
          .enter()
          .append('path')
          .attr('class','clickable')
          .attr('d', a5)
          .attr('stroke', 'black')
          .attr('fill', function (d) { return color(d); })
          .on('click', clickhandler);

        svg.append('g')
          .selectAll('.label')
          .data(pie(aa))
          .enter()
          .append('text')
          .attr('class', 'label clickable')
          .text(function (d) {
              return d.data.abbr;
          })
          .attr('transform', function (d) {
              var c = a5.centroid(d);
              var angle = (d.startAngle + d.endAngle) / 2 * 180 / 3.14;
              if (angle > 90 && angle < 270) angle = angle - 180;
              return 'translate(' + c + ') rotate(' + (angle) + ')';
          })
          .attr('text-anchor', 'middle')
          .attr('alignment-baseline', 'middle')
          .on('click',clickhandler);
        svg.append('g')
          .selectAll('.label')
          .data(pie(aa))
          .enter()
          .append('text')
          .attr('class', 'label clickable')
          .style('font-size', '2em')
          .text(function (d) {
              return d.data.letter;
          })
          .attr('transform', function (d) {
              var c = a5.centroid(d);
              var angle = (d.startAngle + d.endAngle) / 2 * 180 / 3.14;
              if (angle > 90 && angle < 270) angle = angle - 180;
              return 'translate(' + c[0] * 1.08 + ',' + c[1] * 1.08 + ') rotate(' + (angle) + ')';
          })
          .attr('text-anchor', 'middle')
          .attr('alignment-baseline', 'middle')
          .on('click', clickhandler);
        $('.clickable').css('cursor','pointer');
        function clickhandler(d,i){
            d=d.data;
            if(wildtype_struct==false && mutant_struct==false){
                //No valid entries exist; treat this click as a selection for wildtype
                wildtype.val(d.abbr).trigger('change');
            }
            else if(wildtype_struct && mutant_struct==false){
                //If this click is on the already-selected wildtype amino acid, deselect.
                //Otherwise treat it as a selection for mutant
                if(wildtype_struct.letter==d.letter) wildtype.val('').trigger('change');
                else mutant.val(d.abbr).trigger('change');
            }
            else if(wildtype_struct==false && mutant_struct){
                //If this click is on the already-selected mutant amino acid, deselect.
                //Otherwise treat it as a selection for wildtype
                if(mutant_struct.letter==d.letter) mutant.val('').trigger('change');
                else wildtype.val(d.abbr).trigger('change');
            }
            else if(wildtype_struct && mutant_struct){
                //If this click is on a selected amino acid, deselect it. Otherwise, ignore.
                if(wildtype_struct.letter==d.letter) wildtype.val('').trigger('change');
                if(mutant_struct.letter==d.letter) mutant.val('').trigger('change');
            }
            d3.event.stopPropagation();
        }
        function redraw() {
            var aa1 = find_aa(codon1);
            var aa2 = find_aa(codon2);
            wildtype_struct = aa1;
            mutant_struct = aa2;

            var paths = svg.selectAll('path:not(.nofill)');
            var data = paths.data();
            paths.data(data);
            paths.attr('fill', function (d) { return color(d); });

            $('#aainfo use').attr('opacity', 0);
            aawildtypetext.empty();
            aawildtypeheader.empty();
            aamutanttext.empty();
            aamutantheader.empty();

            if (aa1) aa1.svgwildtype.attr('opacity', 1);
            if (aa2) aa2.svgmutant.attr('opacity', 1);

            var wt = aatext(aa1, 'Wildtype', codon1);
            var mt = aatext(aa2, 'Mutant', codon2);
            aawildtypeheader.append(wt.header);
            aawildtypetext.append(wt.body);
            aamutantheader.append(mt.header);
            aamutanttext.append(mt.body);

            // Keep the information boxes visible so empty inputs can show placeholders.
            aawildtypeinfo.finish().animate({ height: '200px' });
            aamutantinfo.finish().animate({ height: '200px' });
        }
        function aatext(aa, label, input) {
            var t = {};
            var accent = label === 'Wildtype' ? '#2563eb' : '#db2777';
            var softAccent = label === 'Wildtype' ? '#eff6ff' : '#fdf2f8';
            t.header = $('<div>').css({
                'font-family': 'Arial, sans-serif',
                'font-size': '14px',
                'font-weight': '700',
                'padding': '10px 12px',
                'color': '#ffffff',
                'background': accent,
                'border-radius': '0 0 0 0',
                'letter-spacing': '0.01em'
            });
            t.body = $('<div>').css({
                'font-family': 'Arial, sans-serif',
                'font-size': '13px',
                'line-height': '1.45',
                'padding': '10px 12px',
                'color': '#172033'
            });

            function addRow(key, value, muted) {
                var row = $('<div>').appendTo(t.body).css({
                    'display': 'flex',
                    'align-items': 'center',
                    'justify-content': 'space-between',
                    'gap': '8px',
                    'padding': '7px 9px',
                    'margin-bottom': '6px',
                    'border-radius': '7px',
                    'background': muted ? '#f8fafc' : softAccent,
                    'border': '1px solid ' + (muted ? '#e2e8f0' : (label === 'Wildtype' ? '#dbeafe' : '#fce7f3')),
                    'white-space': 'normal',
                    'text-align': 'left'
                });
                $('<span>').appendTo(row).text(key).css({
                    'color': '#64748b',
                    'font-weight': '600',
                    'flex': '1 1 auto'
                });
                var valueColor = muted ? '#94a3b8' : '#172033';
                if (key === 'Charge' && !muted) {
                    valueColor = value === 'Positive' ? '#0f766e' : (value === 'Negative' ? '#be123c' : '#475569');
                } else if (key === 'Hydropathy' && !muted) {
                    valueColor = value === 'Hydrophobic' ? '#b45309' : (value === 'Hydrophilic' ? '#0369a1' : '#6d28d9');
                }
                $('<span>').appendTo(row).text(value).css({
                    'color': valueColor,
                    'font-weight': '700',
                    'text-align': 'right',
                    'flex': '0 1 auto'
                });
            }

            var value = (input || '').trim();
            if (aa) {
                t.header.text(label + '  /  AminoAcid("' + aa.full + '")');
                $.each(aa.display_info, function (i, field) {
                    var key = Object.keys(field)[0];
                    addRow(key, field[key], false);
                });
            } else if (value.length === 0 || /^[ACGT]{1,2}$/i.test(value)) {
                t.header.text(label + '  /  Waiting for input');
                addRow('Side chain', 'Not entered', true);
                addRow('Charge', 'Not entered', true);
                addRow('Hydropathy', 'Not entered', true);
            } else {
                t.header.css({ 'background': '#b91c1c' });
                t.header.text(label + '  /  Invalid input');
                addRow('Your input', '"' + value + '"', false);
                addRow('Problem', 'Enter a valid codon or amino acid', true);
            }
            return t;
        }
        function clone(obj) {
            if (null == obj || "object" != typeof obj) return obj;

            // Handle Date
            if (obj instanceof Date) {
                var copyDate = new Date();
                copyDate.setTime(obj.getTime());
                return copyDate;
            }

            // Handle Array
            if (obj instanceof Array) {
                var copyArr = [];
                for (var i = 0, len = obj.length; i < len; i++) {
                    copyArr[i] = clone(obj[i]);
                }
                return copyArr;
            }

            // Handle Object
            if (obj instanceof Object) {
                var copyObj = {};
                for (var attr in obj) {
                    if (obj.hasOwnProperty(attr)) copyObj[attr] = clone(obj[attr]);
                }
                return copyObj;
            }

        }
        redraw();
        return target;
    }
    return this;
}